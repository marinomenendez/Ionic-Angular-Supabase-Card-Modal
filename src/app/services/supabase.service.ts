import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
@Injectable({
    providedIn: 'root'
})

export class SupabaseService {
    supabase = createClient(
        'https://aqqwjzhnolfjejnpkfrz.supabase.co',
        'sb_publishable_N40ILmqRQ0aP2HtGIxWFQg_fjMirvkv'
    );

}