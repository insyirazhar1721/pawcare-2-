<?php
namespace App\Http\Controllers;

use App\Models\{Animal, DonationCampaign, User};
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** Generic create/read/update/delete, search, filter and PDF export for every module. */
class CrudController extends Controller
{
    private function module(string $key): array
    {
        $module = config("modules.$key") ?? abort(404);
        abort_if(! empty($module['admin_only']) && auth()->user()->role !== 'admin', 403);
        return $module + ['key' => $key];
    }

    /** Id => label lists for the relation dropdowns and table cells. */
    private function lookups(): array
    {
        return ['animal' => Animal::orderBy('name')->pluck('name', 'id'),
            'campaign' => DonationCampaign::pluck('name', 'id'), 'user' => User::pluck('name', 'id')];
    }

    /** Keyword search over the text columns, plus exact dropdown filters. */
    private function search(Request $r, array $m)
    {
        $q = $m['model']::query();
        if ($term = trim((string) $r->query('q'))) {
            $q->where(function ($w) use ($m, $term) {
                foreach ($m['fields'] as $col => [$type]) {
                    if (in_array($type, ['text', 'textarea', 'select'])) $w->orWhere($col, 'like', "%$term%");
                }
                if (isset($m['fields']['animal_id'])) $w->orWhereIn('animal_id', Animal::where('name', 'like', "%$term%")->select('id'));
            });
        }
        foreach ($m['fields'] as $col => $f) {
            if ($f[0] === 'select' && $r->filled($col)) $q->where($col, $r->query($col));
        }
        return $q->latest('id');
    }

    public function index(Request $r, string $module)
    {
        $m = $this->module($module);
        return view('crud.index', ['m' => $m, 'look' => $this->lookups(), 'rows' => $this->search($r, $m)->paginate(10)->withQueryString()]);
    }

    public function pdf(Request $r, string $module)
    {
        $m = $this->module($module);
        return Pdf::loadView('crud.pdf', ['m' => $m, 'look' => $this->lookups(), 'rows' => $this->search($r, $m)->get()])
            ->setPaper('a4', 'landscape')->download("pawcare-$module-".now()->format('Ymd').'.pdf');
    }

    public function show(string $module, int $id)
    {
        $m = $this->module($module);
        return view('crud.show', ['m' => $m, 'look' => $this->lookups(), 'row' => $m['model']::findOrFail($id)]);
    }

    public function create(string $module)
    {
        $m = $this->module($module);
        return view('crud.form', ['m' => $m, 'look' => $this->lookups(), 'row' => new $m['model']]);
    }

    public function edit(string $module, int $id)
    {
        $m = $this->module($module);
        return view('crud.form', ['m' => $m, 'look' => $this->lookups(), 'row' => $m['model']::findOrFail($id)]);
    }

    public function store(Request $r, string $module)
    {
        $m = $this->module($module);
        return $this->save($r, $m, new $m['model']);
    }

    public function update(Request $r, string $module, int $id)
    {
        $m = $this->module($module);
        return $this->save($r, $m, $m['model']::findOrFail($id));
    }

    private function save(Request $r, array $m, $row)
    {
        $rules = array_map(fn ($f) => explode('|', $f[1]), $m['fields']);
        if ($m['key'] === 'users') {
            $rules['username'][] = Rule::unique('users')->ignore($row->id);
            if (! $row->exists) $rules['password'][0] = 'required';
            // An admin cannot remove their own admin role.
            if ($row->id === auth()->id()) $rules['role'] = ['required', 'in:admin'];
        }
        if ($m['key'] === 'donations') $rules['reference_no'][] = Rule::unique('donations')->ignore($row->id);

        $data = $r->validate($rules);
        foreach ($m['fields'] as $col => [$type]) {
            if ($type === 'file') {
                if ($r->hasFile($col)) $data[$col] = self::upload($r->file($col));
                else unset($data[$col]);
            }
            if ($type === 'password' && empty($data[$col])) unset($data[$col]);
        }
        $row->fill($data)->save();
        return redirect()->route('crud.show', [$m['key'], $row->id])->with('ok', 'Record saved.');
    }

    public function destroy(string $module, int $id)
    {
        $m = $this->module($module);
        if ($module === 'users' && $id === auth()->id()) return back()->withErrors('You cannot delete your own account.');
        $row = $m['model']::findOrFail($id);
        // Deleting a campaign with donations would erase donation history.
        if ($module === 'campaigns' && \App\Models\Donation::where('campaign_id', $id)->exists()) {
            return back()->withErrors('This campaign has donations. Set it to Closed instead.');
        }
        $row->delete();
        return redirect()->route('crud.index', $module)->with('ok', 'Record deleted.');
    }

    public static function upload($file): string
    {
        $name = $file->hashName();
        $file->move(public_path('uploads'), $name);
        return "uploads/$name";
    }
}
