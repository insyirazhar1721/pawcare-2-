@extends('layout')
@section('title', 'Adoption Application')
@section('content')
<h1>Adopt {{ $animal->name }}</h1><form method="post" class="pc-card p-4">@csrf
@foreach(['applicant_name' => 'Full name', 'phone' => 'Phone', 'email' => 'Email', 'living_situation' => 'Living situation'] as $n => $l)<label>{{ $l }}</label><input class="form-control mb-2" name="{{ $n }}" value="{{ old($n) }}" required>@endforeach
@foreach(['reason' => 'Why do you want to adopt?', 'experience' => 'Pet experience', 'additional_info' => 'Additional info (optional)'] as $n => $l)<label>{{ $l }}</label><textarea class="form-control mb-2" name="{{ $n }}">{{ old($n) }}</textarea>@endforeach
<button class="btn btn-pc">Submit application</button></form>
@endsection
