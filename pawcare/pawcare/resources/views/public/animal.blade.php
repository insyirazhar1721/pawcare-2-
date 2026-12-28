@extends('layout')
@section('title', 'Animal')
@section('content')
<a class="btn btn-sm btn-outline-pc mb-3" href="/adoption">← Back</a>
<div class="row g-4"><div class="col-md-5"><img class="img-fluid rounded-4" src="{{ $animal->photo_url }}" alt="{{ $animal->name }}"></div>
<div class="col-md-7"><h1>{{ $animal->name }}</h1><p>{{ $animal->description }}</p><table class="table table-bordered bg-white">
@foreach(['type','breed','age','gender','weight','health_status','adoption_status','vaccinated','vaccine_type','vaccine_date','allergies','medical_conditions','neutered','rescue_date','adopt_date','rescue_background'] as $f)
<tr><th>{{ \Illuminate\Support\Str::headline($f) }}</th><td>{{ $animal->$f ?: '-' }}</td></tr>@endforeach</table>
@if($animal->adoption_status === 'Available')<a class="btn btn-or" href="/adopt/{{ $animal->id }}">Adopt {{ $animal->name }}</a>@endif</div></div>
<h4 class="mt-4">Care records</h4><div class="table-responsive"><table class="table bg-white"><tr><th>Type</th><th>Title</th><th>Date</th><th>Next due</th><th>Status</th></tr>
@forelse($animal->careRecords as $c)<tr><td>{{ $c->record_type }}</td><td>{{ $c->title }}</td><td>{{ $c->care_date }}</td><td>{{ $c->next_due ?: '-' }}</td><td>{{ $c->status }}</td></tr>@empty<tr><td colspan="5">No records.</td></tr>@endforelse</table></div>
@endsection
