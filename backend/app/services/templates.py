"""HTML + plain-text emails. Every piece of user input is escaped."""

from html import escape


def _multiline(s: str) -> str:
    return escape(s).replace("\r\n", "<br>").replace("\n", "<br>")


def _shell(inner: str) -> str:
    return (
        '<!doctype html><html><body style="margin:0;background:#f4f4f5;padding:24px;'
        'font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#18181b">'
        '<table role="presentation" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;'
        'border-radius:14px;border:1px solid #e4e4e7;overflow:hidden">'
        '<tr><td style="height:4px;background:#a3e635"></td></tr>'
        f'<tr><td style="padding:28px 32px">{inner}</td></tr></table></body></html>'
    )


def owner_email(name: str, email: str, subject: str, message: str, received_at: str) -> tuple[str, str, str]:
    """(subject, html, text) for the notification sent to the site owner."""
    subj = f"Portfolio: {subject} (from {name})"
    html = _shell(
        '<p style="margin:0 0 4px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#71717a">'
        "New message from dakshk.tech</p>"
        f'<h1 style="margin:0 0 20px;font-size:22px;line-height:1.3">{escape(subject)}</h1>'
        '<table role="presentation" style="font-size:14px;margin-bottom:20px">'
        f'<tr><td style="color:#71717a;padding:2px 16px 2px 0">From</td><td><strong>{escape(name)}</strong></td></tr>'
        f'<tr><td style="color:#71717a;padding:2px 16px 2px 0">Email</td><td><a href="mailto:{escape(email)}" '
        f'style="color:#4d7c0f">{escape(email)}</a></td></tr>'
        f'<tr><td style="color:#71717a;padding:2px 16px 2px 0">Received</td><td>{escape(received_at)}</td></tr>'
        "</table>"
        '<div style="font-size:15px;line-height:1.65;background:#fafafa;border:1px solid #f4f4f5;border-radius:10px;'
        f'padding:16px 18px">{_multiline(message)}</div>'
        f'<p style="margin:20px 0 0;font-size:13px;color:#71717a">Hit <strong>Reply</strong> to answer {escape(name)} directly.</p>'
    )
    text = f"New message from dakshk.tech\n\nFrom: {name} <{email}>\nSubject: {subject}\nReceived: {received_at}\n\n{message}\n"
    return subj, html, text


def auto_reply_email(name: str, subject: str, message: str, owner_name: str) -> tuple[str, str, str]:
    """(subject, html, text) for the "thanks, I got your message" reply to the visitor."""
    first, owner_first = name.split(" ")[0], owner_name.split(" ")[0]
    subj = f"Thanks for reaching out, {first}!"
    html = _shell(
        f'<h1 style="margin:0 0 14px;font-size:22px">Hi {escape(first)},</h1>'
        f'<p style="font-size:15px;line-height:1.65;margin:0 0 14px">Thanks for your message about <strong>{escape(subject)}</strong>. '
        "It landed safely in my inbox, and I'll get back to you personally soon.</p>"
        '<p style="font-size:15px;line-height:1.65;margin:0 0 22px">Meanwhile, you can look through my work at '
        '<a href="https://dakshk.tech" style="color:#4d7c0f">dakshk.tech</a> or on '
        '<a href="https://github.com/Daksh-K-11" style="color:#4d7c0f">GitHub</a>.</p>'
        f'<p style="font-size:15px;margin:0">{escape(owner_first)}</p>'
        '<p style="font-size:12px;color:#a1a1aa;margin:28px 0 0;border-top:1px solid #f4f4f5;padding-top:14px">'
        f"For reference, your message:<br>{_multiline(message)}</p>"
    )
    text = (
        f'Hi {first},\n\nThanks for your message about "{subject}". It landed safely in my inbox, '
        f"and I'll get back to you personally soon.\n\nMeanwhile, you can look through my work at https://dakshk.tech\n\n{owner_first}\n"
    )
    return subj, html, text
