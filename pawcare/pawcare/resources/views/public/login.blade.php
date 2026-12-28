@extends('layout')
@section('title', 'Login')
@section('content')
<form method="post" class="pc-card p-4 mx-auto" style="max-width:420px">@csrf<h2>Login</h2><label>Username</label><input class="form-control mb-2" name="username" value="{{ old('username') }}" required autofocus>
<label>Password</label><input type="password" class="form-control mb-2" name="password" required><label class="mb-3"><input type="checkbox" name="remember"> Remember me</label><button class="btn btn-pc w-100">Login</button><p class="mt-3 mb-0">No account? <a href="/register">Register</a></p></form>
@endsection
