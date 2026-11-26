using System.Net;
using System.Text;

namespace Nestor.Services;

public record PasswordResetLink(string Username, string Url);

public static class PasswordResetEmail
{
    public static (string Html, string Text) Render(IReadOnlyList<PasswordResetLink> links, int lifetimeMinutes)
    {
        var accounts = new StringBuilder();
        var text = new StringBuilder($"NESTOR+ – obnovení hesla\n\nDobrý den,\n\nobdrželi jsme žádost o obnovení hesla. Nové heslo si nastavíte otevřením odkazu u svého uživatelského jména.\n\n");
        foreach (var link in links)
        {
            string username = WebUtility.HtmlEncode(link.Username);
            string url = WebUtility.HtmlEncode(link.Url);
            accounts.Append($"""
                <p style="margin:24px 0 12px;">Uživatelské jméno: <strong>{username}</strong></p>
                <table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr>
                <td bgcolor="#445522" style="padding:16px 24px;border-radius:6px;text-align:center;">
                <a href="{url}" style="font-family:Arial,Helvetica,sans-serif;font-size:20px;line-height:28px;font-weight:bold;color:#ffffff;text-decoration:underline;">Nastavit nové heslo</a>
                </td></tr></table>
                <p style="margin:16px 0 8px;">Pokud tlačítko nefunguje, zkopírujte celý následující odkaz do adresního řádku prohlížeče:</p>
                <p style="margin:0 0 24px;word-break:break-all;overflow-wrap:anywhere;"><a href="{url}" style="color:#445522;text-decoration:underline;word-break:break-all;">{url}</a></p>
                """);
            text.Append($"Uživatelské jméno: {link.Username}\nNastavit nové heslo:\n{link.Url}\n\n");
        }
        string notice = $"Každý odkaz platí {lifetimeMinutes} minut a lze jej použít pouze jednou. Po změně hesla se znovu přihlaste.";
        const string ignore = "Pokud jste o obnovení hesla nežádali, tuto zprávu ignorujte. Vaše heslo zůstane beze změny. Odkaz nikomu nepřeposílejte.";
        text.Append($"{notice}\n\n{ignore}\n\nS pozdravem\nTým NESTOR+\n");
        string html = $$"""
            <!DOCTYPE html>
            <html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Obnovení hesla – NESTOR+</title></head>
            <body style="margin:0;padding:0;background-color:#f4f5f2;color:#263024;">
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#f4f5f2"><tr><td align="center" style="padding:24px 12px;">
            <!--[if mso]><table role="presentation" width="600" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
            <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:600px;"><tr><td style="padding:32px 24px;font-family:Arial,Helvetica,sans-serif;font-size:18px;line-height:28px;">
            <p style="margin:0 0 24px;font-size:24px;font-weight:bold;color:#445522;">NESTOR+</p>
            <h1 style="margin:0 0 24px;font-size:26px;line-height:34px;">Obnovení hesla</h1>
            <p style="margin:0 0 16px;">Dobrý den,</p>
            <p style="margin:0 0 16px;">obdrželi jsme žádost o obnovení hesla. Nové heslo si nastavíte otevřením odkazu u svého uživatelského jména.</p>
            {{accounts}}
            <p style="margin:24px 0 16px;">{{notice}}</p>
            <p style="margin:0 0 24px;">{{ignore}}</p>
            <p style="margin:0;">S pozdravem<br>Tým NESTOR+</p>
            </td></tr></table>
            <!--[if mso]></td></tr></table><![endif]-->
            </td></tr></table></body></html>
            """;
        return (html, text.ToString());
    }
}
