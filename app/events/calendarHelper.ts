export function generateGoogleCalendarUrl(event: {
  title: string;
  date: string;
  endDate?: string;
  description: string;
  location: string;
}): string {
  const start = new Date(event.date).toISOString().replace(/-|:|\.\d+/g, '');
  let end = start;
  if (event.endDate) {
    end = new Date(event.endDate).toISOString().replace(/-|:|\.\d+/g, '');
  } else {
    // default duration 2 hours
    const endDate = new Date(event.date);
    endDate.setHours(endDate.getHours() + 2);
    end = endDate.toISOString().replace(/-|:|\.\d+/g, '');
  }
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function generateIcalFile(event: {
  title: string;
  date: string;
  endDate?: string;
  description: string;
  location: string;
}): string {
  const start = new Date(event.date);
  let end = event.endDate ? new Date(event.endDate) : new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const format = (date: Date) => date.toISOString().replace(/-|:|\.\d+/g, '');
  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Somaliland Museum//Events//EN
BEGIN:VEVENT
UID:${Date.now()}@somalilandmuseum.org
DTSTAMP:${format(new Date())}
DTSTART:${format(start)}
DTEND:${format(end)}
SUMMARY:${event.title}
DESCRIPTION:${event.description}
LOCATION:${event.location}
END:VEVENT
END:VCALENDAR`;
}