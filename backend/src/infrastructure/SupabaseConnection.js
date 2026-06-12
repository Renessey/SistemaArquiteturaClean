import { createClient } from '@supabase/supabase-js';

// Infraestrutura - Gerenciador de conexão com Supabase
// Design Pattern: Singleton (para reaproveitar o client e evitar re-instanciação)
export class SupabaseConnection {
  static instance = null;

  static getInstance() {
    if (!SupabaseConnection.instance) {
      SupabaseConnection.instance = new SupabaseConnection();
    }
    return SupabaseConnection.instance;
  }

  constructor() {
    const url = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!url) {
      throw new Error('Variável de ambiente SUPABASE_URL não definida');
    }

    if (!serviceRoleKey) {
      throw new Error('Variável de ambiente SUPABASE_SERVICE_ROLE_KEY não definida');
    }

    // Segurança: backend usa Service Role Key (papel do servidor)
    this.client = createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
      },
    });
  }

  getClient() {
    return this.client;
  }
}

