<?php
use App\Http\Controllers\SiteController;
use App\Models\{Animal, CareRecord};
use Illuminate\Support\Facades\Route;

// Public read-only REST API (no personal data).
Route::get('/animals', fn () => Animal::orderBy('id')->get());
Route::get('/animals/{animal}', fn (Animal $animal) => $animal->load('careRecords'));
Route::get('/care-records', fn () => CareRecord::with('animal:id,name')->get());
Route::get('/monthly-stats', fn () => SiteController::monthly());
