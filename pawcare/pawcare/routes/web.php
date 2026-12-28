<?php
use App\Http\Controllers\{CrudController, SiteController as Site};
use Illuminate\Support\Facades\Route;

Route::get('/', [Site::class, 'home']);
Route::view('/about', 'public.about');
Route::view('/services', 'public.services');
Route::get('/adoption', [Site::class, 'adoption']);
Route::get('/animals/{animal}', [Site::class, 'animal']);
Route::get('/foster', [Site::class, 'foster']);
Route::view('/report', 'public.report');
Route::post('/report', [Site::class, 'storeReport'])->middleware('throttle:10,1,report');
Route::get('/donate', [Site::class, 'donate']);
Route::post('/donate', [Site::class, 'storeDonation'])->middleware('throttle:10,1,donate');

Route::middleware('guest')->group(function () {
    Route::view('/login', 'public.login')->name('login');
    Route::post('/login', [Site::class, 'login'])->middleware('throttle:6,1,login');
    Route::view('/register', 'public.register');
    Route::post('/register', [Site::class, 'register'])->middleware('throttle:6,1,register');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [Site::class, 'logout']);
    Route::get('/dashboard', [Site::class, 'dashboard']);
    Route::middleware('role:customer')->group(function () {
        Route::get('/adopt/{animal}', [Site::class, 'adoptForm']);
        Route::post('/adopt/{animal}', [Site::class, 'storeApplication']);
    });
    Route::middleware('role:admin,staff')->prefix('manage/{module}')->controller(CrudController::class)->name('crud.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::get('/pdf', 'pdf')->name('pdf');
        Route::get('/create', 'create')->name('create');
        Route::post('/', 'store')->name('store');
        Route::get('/{id}', 'show')->whereNumber('id')->name('show');
        Route::get('/{id}/edit', 'edit')->whereNumber('id')->name('edit');
        Route::put('/{id}', 'update')->whereNumber('id')->name('update');
        Route::delete('/{id}', 'destroy')->whereNumber('id')->name('destroy');
    });
});
