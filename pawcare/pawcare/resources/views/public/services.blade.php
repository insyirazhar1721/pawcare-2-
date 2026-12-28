@extends('layout')
@section('title', 'Services')
@section('content')
<h1>Our Services</h1><div class="row g-3">@foreach(['Animal Rescue' => 'Response to public reports of stray, injured or sick animals.', 'Care & Vaccination Records' => 'Health tracking including vaccinations, allergies and special needs.', 'Animal Adoption' => 'Screened, supported adoptions for responsible families.', 'Donation and Support' => 'Fund medical care, food and shelter.'] as $t => $d)<div class="col-md-6"><div class="pc-card p-4 h-100"><h4>{{ $t }}</h4><p>{{ $d }}</p></div></div>@endforeach</div>
@endsection
