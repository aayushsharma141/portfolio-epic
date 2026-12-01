import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Loader2, CheckCircle2 } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { personalInfo } from '@/data/portfolio';
import { contactFormSchema, type ContactFormValues } from '@/lib/contact-form-schema';
type SubmissionState = 'sent' | 'draft' | null;

const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

/**
 * Contact form with client-side validation and a configurable Formspree endpoint.
 * When no endpoint is configured, it prepares a message in the visitor's email app
 * rather than reporting a false successful submission.
 */
export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<SubmissionState>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      projectType: undefined,
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmissionState(null);
    form.clearErrors('root');

    try {
      if (formspreeEndpoint) {
        const endpoint = new URL(formspreeEndpoint);
        if (endpoint.protocol !== 'https:') {
          throw new Error('The contact form endpoint must use HTTPS.');
        }

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 15000);
        let response: Response;
        try {
          response = await fetch(endpoint.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: data.name,
              email: data.email,
              _replyto: data.email,
              projectType: data.projectType,
              message: data.message,
              _subject: `New ${data.projectType} inquiry from ${data.name}`,
            }),
            signal: controller.signal,
          });
        } finally {
          window.clearTimeout(timeoutId);
        }

        if (!response.ok) throw new Error('Failed to send message');
        setSubmissionState('sent');
      } else {
        const subject = `New ${data.projectType} inquiry from ${data.name}`;
        const body = [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Project type: ${data.projectType}`,
          '',
          data.message,
        ].join('\n');
        window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSubmissionState('draft');
      }

      form.reset();
    } catch (error) {
      const timedOut = error instanceof Error && error.name === 'AbortError';
      form.setError('root', {
        message: timedOut
          ? 'The request timed out. Please try again or email me directly.'
          : 'Failed to send the message. Please try again or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submissionState) {
    const usedEmailDraft = submissionState === 'draft';
    return (
      <motion.div
        role="status"
        aria-live="polite"
        className="bg-accent border border-border rounded-sm p-8 text-center space-y-4"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <CheckCircle2 className="size-16 mx-auto text-green-600 dark:text-green-400" />
        <h3 className="text-2xl font-light tracking-wide">
          {usedEmailDraft ? 'Email draft opened' : 'Message sent'}
        </h3>
        <p className="text-muted-foreground font-light leading-relaxed">
          {usedEmailDraft
            ? 'Your email app should open with the message ready. Send it there to complete your inquiry.'
            : "Thank you for reaching out. I'll get back to you as soon as possible."}
        </p>
        {usedEmailDraft && (
          <a className="text-primary underline underline-offset-4" href={`mailto:${personalInfo.email}`}>
            Email me directly
          </a>
        )}
        <Button type="button" variant="outline" onClick={() => setSubmissionState(null)}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" aria-busy={isSubmitting}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-light tracking-wide">Name</FormLabel>
              <FormControl>
                <Input placeholder="Your full name" className="font-light" {...field} />
              </FormControl>
              <FormMessage className="text-xs font-light" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-light tracking-wide">Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="your.email@example.com" className="font-light" {...field} />
              </FormControl>
              <FormMessage className="text-xs font-light" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="projectType"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-light tracking-wide">Project Type</FormLabel>
              <Select onValueChange={field.onChange} value={field.value ?? ''}>
                <FormControl>
                  <SelectTrigger className="font-light">
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="website" className="font-light">Website development</SelectItem>
                  <SelectItem value="social-media" className="font-light">Social media</SelectItem>
                  <SelectItem value="operations" className="font-light">Operations support</SelectItem>
                  <SelectItem value="other" className="font-light">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-xs font-light" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-light tracking-wide">Message</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell me about your project..." className="min-h-32 font-light resize-none" {...field} />
              </FormControl>
              <FormMessage className="text-xs font-light" />
            </FormItem>
          )}
        />

        {form.formState.errors.root && (
          <div role="alert" className="text-sm text-destructive font-light">
            {form.formState.errors.root.message}
          </div>
        )}

        <Button type="submit" className="w-full py-6 text-base font-light tracking-wide" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-5 animate-spin" />
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </Button>
      </form>
    </Form>
  );
}
