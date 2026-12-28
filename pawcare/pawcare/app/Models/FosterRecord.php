<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FosterRecord extends Model
{
    protected $guarded = ["id"];
    public function animal() { return $this->belongsTo(Animal::class); }
    /** Keep the animal status in step with its foster record. */
    protected static function booted()
    {
        static::saved(function ($f) {
            if ($f->status === "Active") $f->animal->update(["adoption_status" => "Fostered"]);
            elseif ($f->animal->adoption_status === "Fostered") $f->animal->update(["adoption_status" => "Available"]);
        });
    }
}
