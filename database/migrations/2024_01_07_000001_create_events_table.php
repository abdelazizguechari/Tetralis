<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->enum('event_type', ['webinar', 'workshop', 'conference', 'meetup', 'launch']);
            $table->dateTime('event_date');
            $table->dateTime('end_date')->nullable();
            $table->string('location', 255)->nullable()->comment('Physical address or "Online"');
            $table->string('meeting_link', 500)->nullable();
            $table->unsignedInteger('max_attendees')->nullable();
            $table->boolean('is_free')->default(true);
            $table->decimal('price_dzd', 10, 2)->nullable();
            $table->enum('status', ['upcoming', 'live', 'completed', 'cancelled'])->default('upcoming');
            $table->dateTime('registration_deadline')->nullable();
            $table->timestamps();

            $table->index('slug');
            $table->index('status');
            $table->index('event_type');
            $table->index('event_date');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
