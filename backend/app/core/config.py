"""Konfigurasi terpusat. Membaca dari environment / file .env."""
from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_env: str = "development"
    port: int = 8000
    cors_origins: str = "http://localhost:3000"

    # Supabase
    supabase_url: str = ""
    supabase_anon_key: str = ""
    supabase_service_role_key: str = ""
    supabase_storage_bucket: str = "assessments"

    # Resend
    resend_api_key: str = ""
    email_from: str = "Solucent <noreply@solucent.id>"
    solucent_inbox: str = "hello@solucent.id"

    # WhatsApp (Meta Cloud API — BERBAYAR). Default OFF agar hemat biaya deploy.
    whatsapp_enabled: bool = False
    whatsapp_token: str = ""
    whatsapp_phone_id: str = ""
    whatsapp_api_version: str = "v21.0"

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]

    @property
    def supabase_ready(self) -> bool:
        return bool(self.supabase_url and self.supabase_service_role_key)

    @property
    def resend_ready(self) -> bool:
        return bool(self.resend_api_key)

    @property
    def whatsapp_ready(self) -> bool:
        # Harus diaktifkan eksplisit DAN kredensial terisi.
        return self.whatsapp_enabled and bool(self.whatsapp_token and self.whatsapp_phone_id)


@lru_cache
def get_settings() -> Settings:
    return Settings()
