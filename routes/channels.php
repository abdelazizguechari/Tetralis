<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

// Admin channel — only Admin/Manager roles
Broadcast::channel('admin', function ($user) {
    return $user->hasAnyRole(['Admin', 'Manager']);
});
