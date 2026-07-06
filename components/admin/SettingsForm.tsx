"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function SettingsForm() {
  const supabase = createClient();

  const [loading, setLoading] = useState(true);

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");

  const [facebook, setFacebook] = useState("");
  const [instagram, setInstagram] = useState("");
  const [googleMaps, setGoogleMaps] = useState("");

  const [logoUrl, setLogoUrl] = useState("");
  const [heroBannerUrl, setHeroBannerUrl] = useState("");

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);

  const [logoPreview, setLogoPreview] = useState("");
  const [heroPreview, setHeroPreview] = useState("");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadSettings();
  }, []);

  useEffect(() => {
    return () => {
        if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
        }

        if (heroPreview) {
        URL.revokeObjectURL(heroPreview);
        }
    };
  }, [logoPreview, heroPreview]);

  async function loadSettings() {
    const { data, error } = await supabase
      .from("settings")
      .select("*")
      .single();

    if (error) {
      return;
    }

    setCompanyName(data.company_name ?? "");
    setEmail(data.email ?? "");
    setPhone(data.phone ?? "");
    setWhatsapp(data.whatsapp ?? "");
    setAddress(data.address ?? "");

    setFacebook(data.facebook ?? "");
    setInstagram(data.instagram ?? "");
    setGoogleMaps(data.google_maps_url ?? "");

    setLogoUrl(data.logo_url ?? "");
    setHeroBannerUrl(data.hero_banner_url ?? "");

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-8">
        Loading settings...
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();

  setSaving(true);
  setMessage("");

  let newLogoUrl = logoUrl;
  let newHeroBannerUrl = heroBannerUrl;

  // Upload Logo
  if (logoFile) {

    const fileName =
      `logo-${Date.now()}-${logoFile.name}`;

    const { error } = await supabase.storage
      .from("WHS_bucket")
      .upload(fileName, logoFile);

    if (error) {
      setMessage(error.message);
      setSaving(false);
      return;
    }

    const { data } = supabase.storage
      .from("WHS_bucket")
      .getPublicUrl(fileName);

    newLogoUrl = data.publicUrl;
  }

  // Upload Hero Banner
  if (heroFile) {

    const fileName =
      `hero-${Date.now()}-${heroFile.name}`;

    const { error } = await supabase.storage
      .from("WHS_bucket")
      .upload(fileName, heroFile);

    if (error) {
      setMessage(error.message);
      setSaving(false);
      return;
    }

    const { data } = supabase.storage
      .from("WHS_bucket")
      .getPublicUrl(fileName);

    newHeroBannerUrl = data.publicUrl;
  }

  const { error } = await supabase
    .from("settings")
    .update({

      company_name: companyName,
      email,
      phone,
      whatsapp,
      address,

      facebook,
      instagram,
      google_maps_url: googleMaps,

      logo_url: newLogoUrl,
      hero_banner_url: newHeroBannerUrl,

      updated_at: new Date(),

    })
    .eq("id", 1);

  if (error) {

    setMessage(error.message);

  } else {

    setLogoUrl(newLogoUrl);
    setHeroBannerUrl(newHeroBannerUrl);

    setLogoFile(null);
    setHeroFile(null);

    setLogoPreview("");
    setHeroPreview("");

    setMessage("✅ Settings updated successfully.");

  }

  setSaving(false);
}

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>

      {/* General Information */}

      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-6 text-2xl font-bold">
          General Information
        </h2>

        <div className="grid gap-6">

          <div>

            <label className="mb-2 block font-medium">
              Company Name
            </label>

            <input
              value={companyName}
              onChange={(e) =>
                setCompanyName(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Phone
            </label>

            <input
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              WhatsApp
            </label>

            <input
              value={whatsapp}
              onChange={(e) =>
                setWhatsapp(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Address
            </label>

            <textarea
              rows={4}
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

        </div>

      </div>

      {/* Social */}

      <div className="rounded-xl border bg-white p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Social Media
        </h2>

        <div className="grid gap-6">

          <div>

            <label className="mb-2 block font-medium">
              Facebook
            </label>

            <input
              value={facebook}
              onChange={(e) =>
                setFacebook(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Instagram
            </label>

            <input
              value={instagram}
              onChange={(e) =>
                setInstagram(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

          <div>

            <label className="mb-2 block font-medium">
              Google Maps URL
            </label>

            <input
              value={googleMaps}
              onChange={(e) =>
                setGoogleMaps(e.target.value)
              }
              className="w-full rounded-lg border p-3"
            />

          </div>

        </div>

      </div>
      {/* Branding */}

<div className="rounded-xl border bg-white p-6">

  <h2 className="mb-6 text-2xl font-bold">
    Branding
  </h2>

  <div className="grid gap-8">

    {message && (

  <div
        className="
        rounded-lg
        border
        border-green-300
        bg-green-50
        p-4
        text-green-700
        "
    >
        {message}
    </div>

    )}

    {/* Logo */}

    <div>

      <label className="mb-2 block font-medium">
        Company Logo
      </label>

      {(logoPreview || logoUrl) && (

        <img
          src={logoPreview || logoUrl}
          alt="Logo Preview"
          className="
            mb-4
            h-32
            w-32
            rounded-lg
            border
            object-contain
          "
        />

      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {

          const selected =
            e.target.files?.[0];

          if (!selected) return;

          if (
            !selected.type.startsWith("image/")
          ) {
            alert("Please select an image.");
            return;
          }

          if (
            selected.size >
            2 * 1024 * 1024
          ) {
            alert("Image must be smaller than 2MB.");
            return;
          }

          if (logoPreview) {
            URL.revokeObjectURL(logoPreview);
          }

          setLogoFile(selected);
          setLogoPreview(
            URL.createObjectURL(selected)
          );

        }}
      />

    </div>

    {/* Hero Banner */}

    <div>
      <label className="mb-2 block font-medium">
        Hero Banner
      </label>

      {(heroPreview || heroBannerUrl) && (

        <img
          src={heroPreview || heroBannerUrl}
          alt="Hero Banner"
          className="
            mb-4
            h-52
            w-full
            rounded-lg
            border
            object-cover
          "
        />

      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {

          const selected =
            e.target.files?.[0];

          if (!selected) return;

          if (
            !selected.type.startsWith("image/")
          ) {
            alert("Please select an image.");
            return;
          }

          if (
            selected.size >
            2 * 1024 * 1024
          ) {
            alert("Image must be smaller than 2MB.");
            return;
          }

          if (heroPreview) {
            URL.revokeObjectURL(heroPreview);
          }

          setHeroFile(selected);
          setHeroPreview(
            URL.createObjectURL(selected)
          );

        }}
      />
    </div>

  </div>
  <div className="flex justify-end">

    <button
        type="submit"
        disabled={saving}
        className="
        rounded-lg
        bg-black
        px-8
        py-3
        text-white
        transition
        hover:bg-gray-800
        disabled:opacity-50
        "
    >

        {saving
        ? "Saving..."
        : "Save Changes"}

    </button>

    </div>

</div>

    </form>
  );
}