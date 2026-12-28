<?php
/* One entry per CRUD module. Field format: column => [type, validation rules, options].
   Types: text, number, date, textarea, select, password, file, animal, campaign, user */
$sel = fn (string ...$o) => ['select', 'required|in:'.implode(',', $o), $o];
$req = fn (int $max = 100) => ['text', "required|string|max:$max"];
$opt = ['text', 'nullable|string|max:255'];
$long = ['textarea', 'nullable|string|max:3000'];
$must = ['textarea', 'required|string|max:3000'];
$day = ['date', 'required|date'];
$maybe = ['date', 'nullable|date'];
$photo = ['file', 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'];
$animal = ['animal', 'required|exists:animals,id'];
$types = ['Dog', 'Cat', 'Rabbit', 'Other'];

return [
    'animals' => ['title' => 'Animals', 'model' => App\Models\Animal::class,
        'columns' => ['name', 'type', 'breed', 'gender', 'vaccinated', 'adoption_status'],
        'fields' => ['name' => $req(), 'type' => $sel(...$types), 'breed' => $req(), 'age' => $req(50),
            'gender' => $sel('Male', 'Female'), 'weight' => ['text', 'nullable|string|max:30'], 'health_status' => $req(50),
            'adoption_status' => $sel('Available', 'Under Treatment', 'Fostered', 'Adopted'),
            'vaccinated' => $sel('Yes', 'Partial', 'No'), 'vaccine_date' => $maybe, 'vaccine_type' => $opt,
            'allergies' => $opt, 'medical_conditions' => $opt, 'neutered' => $sel('Yes', 'No'),
            'rescue_date' => $maybe, 'adopt_date' => $maybe, 'photo_path' => $photo,
            'description' => $long, 'rescue_background' => $long]],
    'care-records' => ['title' => 'Care Records', 'model' => App\Models\CareRecord::class,
        'columns' => ['animal_id', 'record_type', 'title', 'care_date', 'next_due', 'status'],
        'fields' => ['animal_id' => $animal, 'record_type' => $sel('Vaccination', 'Health Check', 'Treatment', 'Deworming', 'Surgery'),
            'title' => $req(150), 'care_date' => $day, 'next_due' => ['date', 'nullable|date|after_or_equal:care_date'],
            'vet_staff' => $req(), 'notes' => $long, 'status' => $sel('Completed', 'Ongoing', 'Scheduled')]],
    'reports' => ['title' => 'Rescue Reports', 'model' => App\Models\RescueReport::class,
        'columns' => ['report_date', 'reporter_name', 'animal_type', 'location', 'status'],
        'fields' => ['reporter_name' => $req(), 'phone' => $req(30), 'animal_type' => $sel(...$types),
            'animal_condition' => $sel('Injured', 'Sick', 'Malnourished', 'Healthy'), 'location' => $req(255),
            'description' => $must, 'photo_path' => $photo,
            'status' => $sel('Pending', 'Investigating', 'Rescued', 'Closed'), 'report_date' => $day]],
    'fosters' => ['title' => 'Foster Records', 'model' => App\Models\FosterRecord::class,
        'columns' => ['animal_id', 'caregiver', 'start_date', 'end_date', 'status'],
        'fields' => ['animal_id' => $animal, 'caregiver' => $req(), 'start_date' => $day,
            'end_date' => ['date', 'nullable|date|after_or_equal:start_date'], 'status' => $sel('Active', 'Completed'), 'health_notes' => $long]],
    'applications' => ['title' => 'Adoption Applications', 'model' => App\Models\AdoptionApplication::class,
        'columns' => ['applied_date', 'applicant_name', 'animal_id', 'phone', 'status'],
        'fields' => ['user_id' => ['user', 'required|exists:users,id'], 'animal_id' => $animal, 'applicant_name' => $req(),
            'phone' => $req(30), 'email' => ['text', 'required|email|max:120'], 'reason' => $must, 'experience' => $must,
            'living_situation' => $req(), 'additional_info' => $long,
            'status' => $sel('Pending', 'Under Review', 'Approved', 'Rejected'), 'applied_date' => $day]],
    'campaigns' => ['title' => 'Campaigns', 'model' => App\Models\DonationCampaign::class,
        'columns' => ['name', 'target_amount', 'raised_amount', 'status'],
        'fields' => ['name' => $req(150), 'description' => $long, 'target_amount' => ['number', 'required|numeric|min:1|max:99999999'],
            'status' => $sel('Active', 'Closed')]],
    'donations' => ['title' => 'Donations', 'model' => App\Models\Donation::class,
        'columns' => ['donation_date', 'donor_name', 'campaign_id', 'amount', 'payment_method', 'reference_no'],
        'fields' => ['campaign_id' => ['campaign', 'required|exists:donation_campaigns,id'], 'donor_name' => $req(),
            'amount' => ['number', 'required|numeric|min:1|max:100000'], 'payment_method' => $req(80),
            'reference_no' => $req(50), 'donation_date' => $day]],
    'users' => ['title' => 'Users', 'model' => App\Models\User::class, 'admin_only' => true,
        'columns' => ['name', 'username', 'role'],
        'fields' => ['name' => $req(), 'username' => ['text', 'required|alpha_dash|max:50'],
            'password' => ['password', 'nullable|string|min:4'], 'role' => $sel('admin', 'staff', 'customer')]],
];
