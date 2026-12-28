<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DonationCampaign extends Model
{
    protected $guarded = ["id"];
    public function getPercentAttribute() { return $this->target_amount > 0 ? min(100, round($this->raised_amount / $this->target_amount * 100)) : 0; }
}
