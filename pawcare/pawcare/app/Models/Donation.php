<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Donation extends Model
{
    protected $guarded = ["id"];
    public function campaign() { return $this->belongsTo(DonationCampaign::class, "campaign_id"); }
    /** Campaign totals follow every donation create, edit and delete. */
    protected static function booted()
    {
        $add = fn ($id, $amount) => DonationCampaign::whereKey($id)->increment("raised_amount", $amount);
        static::created(fn ($d) => $add($d->campaign_id, $d->amount));
        static::deleted(fn ($d) => $add($d->campaign_id, -$d->amount));
        static::updated(function ($d) use ($add) {
            $add($d->getOriginal("campaign_id"), -$d->getOriginal("amount"));
            $add($d->campaign_id, $d->amount);
        });
    }
}
