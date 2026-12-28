@extends('layout')
@section('title', 'Register')
@section('content')
<form method="post" class="pc-card p-4 mx-auto" style="max-width:420px">@csrf<h2>Register</h2>
@foreach(['name' => ['text','Full name'], 'username' => ['text','Username'], 'password' => ['password','Password (min 8)'], 'password_confirmation' => ['password','Confirm password']] as $n => [$t, $l])<label>{{ $l }}</label><input type="{{ $t }}" class="form-control mb-2" name="{{ $n }}" value="{{ $t === 'text' ? old($n) : '' }}" required>@endforeach<button class="btn btn-pc">Create account</button></form>
@endsection
