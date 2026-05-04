<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('plans', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tagline', 255);
            $table->decimal('price_dzd', 10, 2);
            $table->decimal('price_eur', 10, 2);
            $table->enum('billing_cycle', ['once', 'monthly', 'quarterly', 'yearly']);
            $table->json('features')->nullable()->comment('[{label,value,included}]');
            $table->json('limits')->nullable()->comment('{revisions,support_days,team_size}');
            $table->string('highlight_color', 7)->default('#00D4FF')->comment('Hex color for UI theming');
            $table->boolean('is_active')->default(true);
            $table->boolean('is_popular')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();

            $table->index('slug');
            $table->index('is_active');
            $table->index('sort_order');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('plans');
    }
};
