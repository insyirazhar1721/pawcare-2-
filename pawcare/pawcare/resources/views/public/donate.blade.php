@extends('layout')
@section('title', 'Donate')
@section('content')
<h1>Donate</h1><p class="alert alert-warning">Demo only: no real payment is processed.</p>
<div class="row g-3 mb-4">@foreach($campaigns as $c) @include('campaign') @endforeach</div>
<form method="post" class="pc-card p-4">@csrf<label>Campaign</label><select class="form-select mb-2" name="campaign_id">@foreach($campaigns as $c)<option value="{{ $c->id }}">{{ $c->name }}</option>@endforeach</select>
<label>Your name</label><input class="form-control mb-2" name="donor_name" required><label>Amount (RM)</label><input type="number" min="1" step="0.01" class="form-control mb-2" name="amount" required>
<label>Payment method</label><select class="form-select mb-3" name="payment_method">@foreach(['FPX - Maybank','FPX - Bank Islam','FPX - RHB','Touch n Go eWallet'] as $o)<option>{{ $o }}</option>@endforeach</select><button class="btn btn-or">Donate</button></form>
@endsection
