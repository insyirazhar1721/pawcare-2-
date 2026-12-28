@extends('layout')
@section('title', 'Adoption')
@section('content')
<h1>Adopt a Friend</h1>
<form class="row g-2 mb-4"><div class="col-md-3"><input class="form-control" name="q" value="{{ request('q') }}" placeholder="Search name or breed"></div>
@foreach(['type' => ['Dog','Cat','Rabbit','Other'], 'gender' => ['Male','Female'], 'vaccinated' => ['Yes','Partial','No'], 'adoption_status' => ['Available','Under Treatment','Fostered','Adopted']] as $f => $opts)
<div class="col-6 col-md-2"><select class="form-select" name="{{ $f }}"><option value="">All {{ str_replace('_', ' ', $f) }}</option>@foreach($opts as $o)<option @selected(request($f) === $o)>{{ $o }}</option>@endforeach</select></div>
@endforeach
<div class="col-md-1"><button class="btn btn-pc w-100">Go</button></div></form>
<div class="row g-3">@forelse($animals as $a) @include('card') @empty <p>No animals found.</p> @endforelse</div>
<div class="mt-3">{{ $animals->links('pagination::bootstrap-5') }}</div>
@endsection
