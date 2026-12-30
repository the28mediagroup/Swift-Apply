import { useState } from 'react';
import { Plus, Trash2, Check } from 'lucide-react';
import { ExperienceItem, UserProfile } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onSaveProfile: (next: UserProfile) => void;
}

export function ProfileView({ profile, onSaveProfile }: ProfileViewProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const updateField = <K extends keyof UserProfile>(key: K, value: UserProfile[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setSavedNotice(false);
  };

  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      period: '',
      highlights: '',
    };
    setDraft((prev) => ({
      ...prev,
      experience: [...prev.experience, newItem],
    }));
    setSavedNotice(false);
  };

  const updateExperience = (
    id: string,
    field: keyof Omit<ExperienceItem, 'id'>,
    value: string
  ) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
    setSavedNotice(false);
  };

  const removeExperience = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
    setSavedNotice(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSaveProfile(draft);
    setSavedNotice(true);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Build Your Profile
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Enter your details once. Swift Apply uses this to draft calm, accurate resumes and cover letters you can review before sending.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section className="rounded-[14px] border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">Basic details</h2>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-fullName"
                className="block text-sm font-semibold text-slate-800"
              >
                Full name
              </label>
              <input
                id="profile-fullName"
                type="text"
                required
                value={draft.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder="e.g. Clara Bennett"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-email"
                className="block text-sm font-semibold text-slate-800"
              >
                Email address
              </label>
              <input
                id="profile-email"
                type="email"
                required
                value={draft.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-phone"
                className="block text-sm font-semibold text-slate-800"
              >
                Phone number
              </label>
              <input
                id="profile-phone"
                type="tel"
                value={draft.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="(503) 555-0148"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-location"
                className="block text-sm font-semibold text-slate-800"
              >
                City and state
              </label>
              <input
                id="profile-location"
                type="text"
                value={draft.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="Portland, OR"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label
              htmlFor="profile-targetRole"
              className="block text-sm font-semibold text-slate-800"
            >
              Type of role you are looking for
            </label>
            <input
              id="profile-targetRole"
              type="text"
              required
              value={draft.targetRole}
              onChange={(e) => updateField('targetRole', e.target.value)}
              placeholder="e.g. Patient Scheduling Coordinator"
              className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor="profile-summary"
              className="block text-sm font-semibold text-slate-800"
            >
              Short introduction about yourself
            </label>
            <textarea
              id="profile-summary"
              required
              rows={4}
              value={draft.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="Write 2–3 plain sentences about your strengths and past work."
              className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-3 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
            />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="profile-skills"
                className="block text-sm font-semibold text-slate-800"
              >
                Everyday skills
              </label>
              <input
                id="profile-skills"
                type="text"
                value={draft.skills}
                onChange={(e) => updateField('skills', e.target.value)}
                placeholder="Scheduling, phone support, email"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="profile-education"
                className="block text-sm font-semibold text-slate-800"
              >
                Education or training
              </label>
              <input
                id="profile-education"
                type="text"
                value={draft.education}
                onChange={(e) => updateField('education', e.target.value)}
                placeholder="School, degree, or certificate"
                className="mt-1.5 min-h-[48px] w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#2563EB]"
              />
            </div>
          </div>
        </section>

        <section className="rounded-[14px] border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Work experience</h2>
              <p className="mt-1 text-sm text-slate-600">
                Include your most recent or most helpful roles.
              </p>
            </div>
            <button
              type="button"
              onClick={addExperience}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[10px] border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add role</span>
            </button>
          </div>

          {draft.experience.length === 0 ? (
            <p className="mt-5 text-sm text-slate-500">
              No past roles listed yet. Click “Add role” whenever you are ready.
            </p>
          ) : (
            <div className="mt-5 divide-y divide-slate-200">
              {draft.experience.map((item, idx) => (
                <div key={item.id} className={idx === 0 ? 'pb-5' : 'py-5'}>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-700">
                      Role {idx + 1}
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeExperience(item.id)}
                      aria-label={`Remove role ${item.role || idx + 1}`}
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor={`exp-role-${item.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Job title
                      </label>
                      <input
                        id={`exp-role-${item.id}`}
                        type="text"
                        value={item.role}
                        onChange={(e) => updateExperience(item.id, 'role', e.target.value)}
                        className="mt-1 min-h-[44px] w-full rounded-[10px] border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`exp-company-${item.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Company
                      </label>
                      <input
                        id={`exp-company-${item.id}`}
                        type="text"
                        value={item.company}
                        onChange={(e) =>
                          updateExperience(item.id, 'company', e.target.value)
                        }
                        className="mt-1 min-h-[44px] w-full rounded-[10px] border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`exp-period-${item.id}`}
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Dates
                      </label>
                      <input
                        id={`exp-period-${item.id}`}
                        type="text"
                        value={item.period}
                        onChange={(e) => updateExperience(item.id, 'period', e.target.value)}
                        placeholder="2021–Present"
                        className="mt-1 min-h-[44px] w-full rounded-[10px] border border-slate-300 px-3 py-2 text-sm text-slate-900"
                      />
                    </div>
                  </div>
                  <div className="mt-3">
                    <label
                      htmlFor={`exp-highlights-${item.id}`}
                      className="block text-xs font-semibold text-slate-700"
                    >
                      What you helped with
                    </label>
                    <textarea
                      id={`exp-highlights-${item.id}`}
                      rows={2}
                      value={item.highlights}
                      onChange={(e) =>
                        updateExperience(item.id, 'highlights', e.target.value)
                      }
                      className="mt-1 w-full rounded-[10px] border border-slate-300 px-3 py-2 text-sm leading-relaxed text-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div aria-live="polite" className="min-h-[24px] text-sm font-medium text-emerald-700">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4" aria-hidden="true" />
                Your profile changes are saved on this device.
              </span>
            )}
          </div>
          <button
            type="submit"
            className="min-h-[48px] rounded-[10px] bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Save profile
          </button>
        </div>
      </form>
    </div>
  );
}
