<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('client_name');
            $table->string('email');
            $table->string('phone', 30)->nullable();
            $table->string('company')->nullable();
            $table->string('website')->nullable();
            $table->foreignId('plan_id')->nullable()->constrained('plans')->nullOnDelete();
            $table->json('project_type')->nullable()->comment('["web","design"]');
            $table->text('project_description');
            $table->enum('budget_range', ['<50k', '50k-200k', '200k-500k', '500k+'])->comment('Unit: DZD');
            $table->enum('timeline', ['urgent', '1month', '3months', 'flexible']);
            $table->decimal('ai_estimated_price', 10, 2)->nullable();
            $table->text('ai_estimation_notes')->nullable();
            $table->enum('source', ['configurator', 'chat', 'referral', 'direct'])->default('direct');
            $table->enum('status', ['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost'])->default('new');
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();

            $table->index('email');
            $table->index('status');
            $table->index('source');
            $table->index('assigned_to');
            $table->index('created_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
