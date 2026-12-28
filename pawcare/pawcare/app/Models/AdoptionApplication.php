<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AdoptionApplication extends Model
{
    protected $guarded = ["id"];
    public function animal() { return $this->belongsTo(Animal::class); }
    /** Approving an application marks the animal as adopted. */
    protected static function booted()
    {
        static::saved(function ($a) {
            if (($a->wasRecentlyCreated || $a->wasChanged("status")) && $a->status === "Approved") {
                $a->animal->update(["adoption_status" => "Adopted", "adopt_date" => today()]);
            }
        });
    }
}
