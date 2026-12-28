<?php
namespace Database\Seeders;

use App\Models\{AdoptionApplication, Animal, CareRecord, Donation, DonationCampaign, FosterRecord, RescueReport, User};
use Illuminate\Database\Seeder;
use Illuminate\Database\Eloquent\Model;

/** Loads the original demo data (data.json) without firing model events. */
class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $d = json_decode(file_get_contents(__DIR__.'/data.json'), true);
        $date = fn ($v) => preg_match('/^\d{4}-/', $v ?? '') ? $v : null;

        Model::withoutEvents(function () use ($d, $date) {
            foreach ($d['users'] as $u) User::create($u);
            foreach ($d['animals'] as $a) Animal::create([
                'health_status' => $a['health'], 'adoption_status' => $a['status'], 'medical_conditions' => $a['conditions'],
                'rescue_background' => $a['background'], 'vaccine_date' => $date($a['vaccine_date']),
                'rescue_date' => $date($a['rescue_date']), 'adopt_date' => $date($a['adopt_date']),
            ] + array_diff_key($a, array_flip(['health', 'status', 'conditions', 'background'])));
            foreach ($d['care_records'] as $c) CareRecord::create($c);
            foreach ($d['reports'] as $r) RescueReport::create([
                'id' => $r['id'], 'reporter_name' => $r['reporter'], 'phone' => $r['phone'], 'animal_type' => $r['type'],
                'animal_condition' => $r['condition'], 'location' => $r['location'], 'description' => $r['description'],
                'status' => $r['status'], 'report_date' => $r['date'],
            ]);
            foreach ($d['fosters'] as $f) FosterRecord::create([
                'animal_id' => $f['animal_id'], 'caregiver' => $f['caregiver'], 'start_date' => $f['start'],
                'status' => $f['status'], 'health_notes' => $f['health_notes'],
            ]);
            foreach ($d['apps'] as $a) AdoptionApplication::create([
                'user_id' => 3, 'animal_id' => $a['animal_id'], 'applicant_name' => $a['applicant'], 'phone' => $a['phone'],
                'email' => $a['email'], 'reason' => $a['reason'], 'experience' => $a['experience'],
                'living_situation' => $a['living'], 'additional_info' => $a['info'], 'status' => $a['status'], 'applied_date' => $a['date'],
            ]);
            foreach ($d['campaigns'] as $c) DonationCampaign::create([
                'id' => $c['id'], 'name' => $c['name'], 'description' => $c['description'],
                'target_amount' => $c['target'], 'raised_amount' => $c['raised'], 'status' => $c['status'],
            ]);
            foreach ($d['donations'] as $x) Donation::create([
                'campaign_id' => $x['campaign_id'], 'donor_name' => $x['donor'], 'amount' => $x['amount'],
                'payment_method' => $x['method'], 'reference_no' => $x['ref'], 'donation_date' => $x['date'],
            ]);
        });
    }
}
