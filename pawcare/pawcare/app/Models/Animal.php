<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Animal extends Model
{
    protected $guarded = ["id"];
    public function careRecords() { return $this->hasMany(CareRecord::class)->latest("care_date"); }
    public function getPhotoUrlAttribute()
    {
        $path = $this->photo_path ?: "assets/img/".\Illuminate\Support\Str::slug($this->name).".jpg";
        return asset(is_file(public_path($path)) ? $path : "assets/img/domesticshorthair.jpg");
    }
}
