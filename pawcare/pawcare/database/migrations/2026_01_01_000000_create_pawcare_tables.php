<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/** Normalised PAWCARE schema with foreign keys and indexes. */
return new class extends Migration {
    public function up(): void
    {
        Schema::create('users', function (Blueprint $t) {
            $t->id(); $t->string('name', 100); $t->string('username', 50)->unique(); $t->string('password');
            $t->enum('role', ['admin', 'staff', 'customer'])->default('customer');
            $t->rememberToken(); $t->timestamps();
        });
        Schema::create('animals', function (Blueprint $t) {
            $t->id(); $t->string('name', 100);
            $t->enum('type', ['Dog', 'Cat', 'Rabbit', 'Other'])->index();
            $t->string('breed', 100); $t->string('age', 50); $t->enum('gender', ['Male', 'Female']);
            $t->string('weight', 30)->nullable(); $t->string('health_status', 50)->default('Healthy');
            $t->enum('adoption_status', ['Available', 'Under Treatment', 'Fostered', 'Adopted'])->default('Available')->index();
            $t->enum('vaccinated', ['Yes', 'Partial', 'No'])->default('No');
            $t->date('vaccine_date')->nullable(); $t->string('vaccine_type', 120)->nullable();
            $t->string('allergies')->nullable(); $t->string('medical_conditions')->nullable();
            $t->enum('neutered', ['Yes', 'No'])->default('No');
            $t->date('rescue_date')->nullable()->index(); $t->date('adopt_date')->nullable();
            $t->string('photo_path')->nullable(); $t->text('description')->nullable(); $t->text('rescue_background')->nullable();
            $t->timestamps();
        });
        Schema::create('care_records', function (Blueprint $t) {
            $t->id(); $t->foreignId('animal_id')->constrained()->cascadeOnDelete();
            $t->enum('record_type', ['Vaccination', 'Health Check', 'Treatment', 'Deworming', 'Surgery']);
            $t->string('title', 150); $t->date('care_date')->index(); $t->date('next_due')->nullable();
            $t->string('vet_staff', 100); $t->text('notes')->nullable();
            $t->enum('status', ['Completed', 'Ongoing', 'Scheduled'])->default('Completed'); $t->timestamps();
        });
        Schema::create('rescue_reports', function (Blueprint $t) {
            $t->id(); $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->string('reporter_name', 100); $t->string('phone', 30); $t->string('animal_type', 50);
            $t->string('animal_condition', 50); $t->string('location'); $t->text('description');
            $t->string('photo_path')->nullable();
            $t->enum('status', ['Pending', 'Investigating', 'Rescued', 'Closed'])->default('Pending')->index();
            $t->date('report_date'); $t->timestamps();
        });
        Schema::create('foster_records', function (Blueprint $t) {
            $t->id(); $t->foreignId('animal_id')->constrained()->cascadeOnDelete();
            $t->string('caregiver', 100); $t->date('start_date'); $t->date('end_date')->nullable();
            $t->enum('status', ['Active', 'Completed'])->default('Active'); $t->text('health_notes')->nullable(); $t->timestamps();
        });
        Schema::create('adoption_applications', function (Blueprint $t) {
            $t->id(); $t->foreignId('user_id')->constrained()->cascadeOnDelete();
            $t->foreignId('animal_id')->constrained()->cascadeOnDelete();
            $t->string('applicant_name', 100); $t->string('phone', 30); $t->string('email', 120);
            $t->text('reason'); $t->text('experience'); $t->string('living_situation', 100); $t->text('additional_info')->nullable();
            $t->enum('status', ['Pending', 'Under Review', 'Approved', 'Rejected'])->default('Pending')->index();
            $t->date('applied_date'); $t->timestamps();
        });
        Schema::create('donation_campaigns', function (Blueprint $t) {
            $t->id(); $t->string('name', 150); $t->text('description')->nullable();
            $t->decimal('target_amount', 10, 2); $t->decimal('raised_amount', 10, 2)->default(0);
            $t->enum('status', ['Active', 'Closed'])->default('Active'); $t->timestamps();
        });
        Schema::create('donations', function (Blueprint $t) {
            $t->id(); $t->foreignId('campaign_id')->constrained('donation_campaigns')->cascadeOnDelete();
            $t->string('donor_name', 100); $t->decimal('amount', 10, 2); $t->string('payment_method', 80);
            $t->string('reference_no', 50)->unique(); $t->date('donation_date')->index(); $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['donations', 'donation_campaigns', 'adoption_applications', 'foster_records', 'rescue_reports', 'care_records', 'animals', 'users'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
