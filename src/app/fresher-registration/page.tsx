'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function RecruitmentPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    branch: '',
    year: '',
    usn: '',
    cgpa: '',
    programmingLanguages: '',
    toolsFrameworks: '',
    areaOfInterest: '',
    projectLinks: '',
    pastExperience: '',
    timeAvailability: '',
    whyJoin: '',
    contribution: '',
    linkedin: '',
    github: '',
  });

  const handleChange =
    (key: keyof typeof formData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData({ ...formData, [key]: e.target.value });
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Recruitment Form Data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-8">

        <h1 className="text-3xl font-bold mb-2">
          Fresher Registration – Team Challengers
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          Fields marked with <span className="text-red-500">*</span> are mandatory
        </p>

        <form onSubmit={handleSubmit} className="space-y-12">

          {/* BASIC DETAILS */}
          <section className="space-y-6">
            <h2 className="text-lg font-medium">Basic Details</h2>

            <Field label="Full Name *">
              <Input value={formData.fullName} onChange={handleChange('fullName')} />
            </Field>

            <Field label="Email *">
              <Input type="email" value={formData.email} onChange={handleChange('email')} />
            </Field>

            <Field label="Phone Number *">
              <Input value={formData.phone} onChange={handleChange('phone')} />
            </Field>

            <Field label="Branch / Department *">
              <Input value={formData.branch} onChange={handleChange('branch')} />
            </Field>

            <Field label="Year / Semester *">
              <Input value={formData.year} onChange={handleChange('year')} />
            </Field>

            <Field label="USN *">
              <Input value={formData.usn} onChange={handleChange('usn')} />
            </Field>

            <Field label="CGPA (optional)">
              <Input value={formData.cgpa} onChange={handleChange('cgpa')} />
            </Field>
          </section>

          {/* SKILLS */}
          <section className="space-y-6">
            <h2 className="text-lg font-medium">Skills & Interests</h2>

            <Field label="Programming Languages *">
              <Input value={formData.programmingLanguages} onChange={handleChange('programmingLanguages')} />
            </Field>

            <Field label="Tools / Frameworks">
              <Input value={formData.toolsFrameworks} onChange={handleChange('toolsFrameworks')} />
            </Field>

            <Field label="Area of Interest *">
              <Input value={formData.areaOfInterest} onChange={handleChange('areaOfInterest')} />
            </Field>
          </section>

          {/* EXPERIENCE */}
          <section className="space-y-6">
            <h2 className="text-lg font-medium">Experience</h2>

            <Field label="Project Links">
              <Input value={formData.projectLinks} onChange={handleChange('projectLinks')} />
            </Field>

            <Field label="Past Experience">
              <Textarea
                rows={4}
                value={formData.pastExperience}
                onChange={handleChange('pastExperience')}
              />
            </Field>
          </section>

          {/* COMMITMENT */}
          <section className="space-y-6">
            <h2 className="text-lg font-medium">Commitment</h2>

            <Field label="Time Availability per week *">
              <Input value={formData.timeAvailability} onChange={handleChange('timeAvailability')} />
            </Field>

            <Field label="Why do you want to join? *">
              <Textarea
                rows={4}
                value={formData.whyJoin}
                onChange={handleChange('whyJoin')}
              />
            </Field>

            <Field label="What can you contribute? *">
              <Textarea
                rows={5}
                value={formData.contribution}
                onChange={handleChange('contribution')}
              />
            </Field>
          </section>

          {/* PROFILES */}
          <section className="space-y-6">
            <h2 className="text-lg font-medium">Online Profiles</h2>

            <Field label="GitHub Profile">
              <Input value={formData.github} onChange={handleChange('github')} />
            </Field>

            <Field label="LinkedIn Profile">
              <Input value={formData.linkedin} onChange={handleChange('linkedin')} />
            </Field>
          </section>

          <Button type="submit" className="w-full h-12 text-base">
            Submit Application
          </Button>

        </form>
      </div>
    </div>
  );
}

/* Small helper for layout only (NOT shadcn FormField) */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}