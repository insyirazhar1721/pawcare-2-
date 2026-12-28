<?php
namespace App\Http\Controllers;

use App\Models\{AdoptionApplication, Animal, CareRecord, Donation, DonationCampaign, RescueReport, User};
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;

/** Public pages, authentication, public forms and dashboards. */
class SiteController extends Controller
{
    /** Real monthly totals for the last six months. */
    public static function monthly(): array
    {
        $out = [];
        for ($i = 5; $i >= 0; $i--) {
            $d = now()->startOfMonth()->subMonths($i);
            $range = [$d->toDateString(), $d->copy()->endOfMonth()->toDateString()];
            $out[] = ['month' => $d->format('M Y'),
                'rescues' => Animal::whereBetween('rescue_date', $range)->count(),
                'adoptions' => Animal::where('adoption_status', 'Adopted')->whereBetween('adopt_date', $range)->count(),
                'donations' => (float) Donation::whereBetween('donation_date', $range)->sum('amount')];
        }
        return $out;
    }

    public function home()
    {
        return view('public.home', ['animals' => Animal::where('adoption_status', 'Available')->latest('rescue_date')->take(4)->get(),
            'campaigns' => DonationCampaign::where('status', 'Active')->get(), 'monthly' => self::monthly(),
            'stats' => ['Animals Rescued' => Animal::count(), 'Successful Adoptions' => Animal::where('adoption_status', 'Adopted')->count(),
                'Donations Raised' => 'RM '.number_format(DonationCampaign::sum('raised_amount'), 2)]]);
    }

    public function adoption(Request $r)
    {
        $q = Animal::query();
        if ($term = $r->query('q')) $q->where(fn ($w) => $w->where('name', 'like', "%$term%")->orWhere('breed', 'like', "%$term%"));
        foreach (['type', 'gender', 'vaccinated', 'adoption_status'] as $f) if ($r->filled($f)) $q->where($f, $r->query($f));
        return view('public.adoption', ['animals' => $q->orderBy('name')->paginate(12)->withQueryString()]);
    }

    public function animal(Animal $animal) { return view('public.animal', compact('animal')); }
    public function foster() { return view('public.foster', ['records' => CareRecord::with('animal')->latest('care_date')->get()]); }
    public function donate() { return view('public.donate', ['campaigns' => DonationCampaign::where('status', 'Active')->get()]); }

    public function storeDonation(Request $r)
    {
        $data = $r->validate(['campaign_id' => 'required|exists:donation_campaigns,id,status,Active', 'donor_name' => 'required|max:100',
            'amount' => 'required|numeric|min:1|max:100000', 'payment_method' => 'required|in:FPX - Maybank,FPX - Bank Islam,FPX - RHB,Touch n Go eWallet']);
        $d = Donation::create($data + ['reference_no' => 'PC-'.strtoupper(Str::random(10)), 'donation_date' => today()]);
        return back()->with('ok', "Thank you! Demo donation recorded (no real payment taken). Reference: {$d->reference_no}");
    }

    public function storeReport(Request $r)
    {
        $data = $r->validate(collect(config('modules.reports.fields'))->except(['status', 'report_date'])->map(fn ($f) => $f[1])->all());
        if ($r->hasFile('photo_path')) $data['photo_path'] = CrudController::upload($r->file('photo_path'));
        RescueReport::create($data + ['user_id' => Auth::id(), 'report_date' => today()]);
        return back()->with('ok', 'Report submitted. Our team will follow up.');
    }

    public function adoptForm(Animal $animal)
    {
        abort_unless($animal->adoption_status === 'Available', 404);
        return view('public.adopt', compact('animal'));
    }

    public function storeApplication(Request $r, Animal $animal)
    {
        abort_unless($animal->adoption_status === 'Available', 404);
        $data = $r->validate(collect(config('modules.applications.fields'))->except(['user_id', 'animal_id', 'status', 'applied_date'])->map(fn ($f) => $f[1])->all());
        if (AdoptionApplication::where(['user_id' => Auth::id(), 'animal_id' => $animal->id])->whereIn('status', ['Pending', 'Under Review'])->exists()) {
            return back()->withErrors('You already have an open application for this animal.');
        }
        AdoptionApplication::create($data + ['user_id' => Auth::id(), 'animal_id' => $animal->id, 'applied_date' => today()]);
        return redirect('/dashboard')->with('ok', 'Application submitted.');
    }

    public function login(Request $r)
    {
        $cred = $r->validate(['username' => 'required', 'password' => 'required']);
        if (! Auth::attempt($cred, $r->boolean('remember'))) {
            return back()->withErrors('Invalid username or password.')->onlyInput('username');
        }
        $r->session()->regenerate();
        return redirect()->intended('/dashboard');
    }

    public function register(Request $r)
    {
        $data = $r->validate(['name' => 'required|max:100', 'username' => 'required|alpha_dash|max:50|unique:users', 'password' => 'required|min:8|confirmed']);
        Auth::login(User::create($data + ['role' => 'customer']));
        $r->session()->regenerate();
        return redirect('/dashboard');
    }

    public function logout(Request $r)
    {
        Auth::logout();
        $r->session()->invalidate();
        $r->session()->regenerateToken();
        return redirect('/');
    }

    public function dashboard()
    {
        $user = Auth::user();
        return view('public.dashboard', ['user' => $user, 'monthly' => self::monthly(), 'campaigns' => DonationCampaign::all(),
            'applications' => AdoptionApplication::with('animal')->where('user_id', $user->id)->latest('id')->get(),
            'reports' => RescueReport::where('user_id', $user->id)->latest('id')->get(),
            'counts' => ['Animals' => Animal::count(), 'Pending applications' => AdoptionApplication::where('status', 'Pending')->count(),
                'Pending reports' => RescueReport::where('status', 'Pending')->count(),
                'Care due in 30 days' => CareRecord::whereBetween('next_due', [today(), today()->addDays(30)])->count()]]);
    }
}
