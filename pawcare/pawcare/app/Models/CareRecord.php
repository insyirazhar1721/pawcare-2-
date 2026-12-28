<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CareRecord extends Model
{
    protected $guarded = ["id"];
    public function animal() { return $this->belongsTo(Animal::class); }
}
