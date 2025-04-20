from django.core.management.base import BaseCommand
from django.core.mail import send_mail
from django.conf import settings
from core.models import Waitlist

class Command(BaseCommand):
    help = 'Grant beta access to waitlist users'

    def add_arguments(self, parser):
        parser.add_argument('emails', nargs='+', type=str, help='Email addresses to grant beta access')

    def handle(self, *args, **options):
        emails = options['emails']
        for email in emails:
            try:
                waitlist_entry = Waitlist.objects.get(email=email)
                if not waitlist_entry.has_beta_access:
                    waitlist_entry.has_beta_access = True
                    waitlist_entry.beta_access_token = waitlist_entry.generate_beta_token()
                    waitlist_entry.save()

                    # Send beta access email
                    send_mail(
                        'Welcome to SafeTravel Beta!',
                        f'Hi {waitlist_entry.name},\n\n'
                        f'You now have access to the SafeTravel beta! Use this token to access the platform:\n\n'
                        f'{waitlist_entry.beta_access_token}\n\n'
                        f'Visit https://safetravel.ai/verify-beta to get started.\n\n'
                        f'Best regards,\nThe SafeTravel Team',
                        settings.DEFAULT_FROM_EMAIL,
                        [email],
                        fail_silently=False,
                    )
                    self.stdout.write(self.style.SUCCESS(f'Successfully granted beta access to {email}'))
                else:
                    self.stdout.write(self.style.WARNING(f'{email} already has beta access'))
            except Waitlist.DoesNotExist:
                self.stdout.write(self.style.ERROR(f'Could not find waitlist entry for {email}')) 