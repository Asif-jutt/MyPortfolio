import React from 'react';
import { useForm } from 'react-hook-form';
import { useContactForm } from '@/hooks/useContactForm';
import { Button } from '@/components/ui/Button';
import { Send, Loader2 } from 'lucide-react';
import type { ContactPayload } from '@/types/api';

export const ContactForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactPayload>();

  const contactMutation = useContactForm();

  const onSubmit = (data: ContactPayload) => {
    contactMutation.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-2 p-8 rounded-2xl border border-border-subtle space-y-6"
    >
      <h3 className="text-2xl font-bold text-text-primary mb-6">Send Me a Message</h3>

      {/* Name Input */}
      <div>
        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
          Your Name <span className="text-red-400">*</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Tariq Ahmad"
          {...register('name', {
            required: 'Name is required',
            minLength: { value: 2, message: 'Name must be at least 2 characters' },
            maxLength: { value: 100, message: 'Name cannot exceed 100 characters' },
          })}
          className="w-full px-4 py-3 rounded-lg bg-bg-tertiary border border-border-subtle text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none transition-colors"
        />
        {errors.name && (
          <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.name.message}</p>
        )}
      </div>

      {/* Email Input */}
      <div>
        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
          Email Address <span className="text-red-400">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="e.g. tariq@company.com"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
              message: 'Please enter a valid email address',
            },
          })}
          className="w-full px-4 py-3 rounded-lg bg-bg-tertiary border border-border-subtle text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none transition-colors"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.email.message}</p>
        )}
      </div>

      {/* Subject Input */}
      <div>
        <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
          Subject <span className="text-red-400">*</span>
        </label>
        <input
          id="subject"
          type="text"
          placeholder="e.g. AI RAG Project Inquiry"
          {...register('subject', {
            required: 'Subject is required',
            minLength: { value: 5, message: 'Subject must be at least 5 characters' },
            maxLength: { value: 200, message: 'Subject cannot exceed 200 characters' },
          })}
          className="w-full px-4 py-3 rounded-lg bg-bg-tertiary border border-border-subtle text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none transition-colors"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.subject.message}</p>
        )}
      </div>

      {/* Message Input */}
      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Hi Asif, I'd like to discuss an opportunity..."
          {...register('message', {
            required: 'Message is required',
            minLength: { value: 10, message: 'Message must be at least 10 characters' },
            maxLength: { value: 2000, message: 'Message cannot exceed 2000 characters' },
          })}
          className="w-full px-4 py-3 rounded-lg bg-bg-tertiary border border-border-subtle text-text-primary placeholder:text-text-muted focus:border-accent-cyan focus:outline-none transition-colors resize-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={contactMutation.isPending}
        icon={contactMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        className="w-full"
      >
        {contactMutation.isPending ? 'Sending Message...' : 'Send Message'}
      </Button>
    </form>
  );
};
