/* Booking page: short form, consultation fallback, optional live calendar. Never reports a booking the calendar did not confirm. */
(function () {
  function run() {
    var C = window.DATUM_CONFIG || {}, ctx = window.datumContext || {}, q = new URLSearchParams(location.search);
    var $ = function (id) { return document.getElementById(id); };
    var get = function (k) { return (q.get(k) || ctx[k] || '').slice(0, 300); };
    var track = function (n, p) { if (window.datumTrack) window.datumTrack(n, p); };
    var SALES = C.salesEmail || 'scaling@solulab.com';

    // Timezone: detected from the browser, shown to the visitor and sent with the request so sales can offer local slots
    var TZ = (function () {
      var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
      var m = -new Date().getTimezoneOffset(), h = Math.floor(Math.abs(m) / 60), mm = Math.abs(m) % 60;
      var off = 'GMT' + (m >= 0 ? '+' : '−') + h + (mm ? ':' + (mm < 10 ? '0' : '') + mm : '');
      var region = /^Asia\/Dubai$/.test(z) ? 'uae' : /^Asia\/Riyadh$/.test(z) ? 'ksa' : /^Asia\/Qatar$/.test(z) ? 'qatar' :
        /^Asia\/(Muscat|Bahrain|Kuwait)$/.test(z) ? 'gcc' :
        /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Kentucky|Boise|Juneau|Sitka|Menominee|Nome|North_Dakota)|^Pacific\/Honolulu$|^US\//.test(z) ? 'usa' : '';
      return { zone: z, label: (z ? z.replace(/_/g, ' ') + ' ' : '') + '(' + off + ')', region: region };
    })();

    // Pre-fill from the page the visitor came from, then from the detected timezone
    ['segment', 'role', 'challenge', 'region'].forEach(function (k) {
      var v = get(k), s = $(k);
      if (k === 'region' && v) v = { us: 'usa', gcc: 'gcc' }[v.toLowerCase()] || v.toLowerCase();
      if (v && s.querySelector('option[value="' + v.replace(/"/g, '') + '"]')) s.value = v;
    });
    if (!$('region').value && TZ.region) $('region').value = TZ.region;
    var note = get('ctx');
    if (note) { $('attached').style.display = 'block'; $('attachedTxt').textContent = note; }

    (function () {
      var r = $('region').value;
      var extra = /^(uae|ksa|qatar|gcc)$/.test(r) ? ' GCC sessions run Sunday to Thursday or Monday to Friday; tell us in the notes what suits you.' :
        r === 'usa' ? ' Sessions are available across US Eastern to Pacific business hours.' : '';
      $('tz').textContent = 'Times are in your timezone: ' + TZ.label + '.' + extra;
    })();

    var fromPage = get('from') || 'direct';
    track('booking_view', { from: fromPage });
    var started = false, submitted = false;
    $('f').addEventListener('input', function () { if (!started) { started = true; track('booking_start', { from: fromPage }); } });
    // Abandonment: started the form but left without sending (no personal data in the event)
    window.addEventListener('pagehide', function () {
      if (started && !submitted) track('booking_abandon', { from: fromPage, filled: ['name', 'company', 'email'].filter(function (k) { return $(k).value.trim(); }).length });
    });

    function valid() {
      var ok = true;
      [['name', function (v) { return v.length > 1; }], ['company', function (v) { return v.length > 1; }], ['email', function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }]].forEach(function (r) {
        var el = $(r[0]), good = r[1](el.value.trim());
        $('fl-' + r[0]).classList.toggle('bad', !good); el.setAttribute('aria-invalid', good ? 'false' : 'true');
        if (!good && ok) { el.focus(); ok = false; }
      });
      return ok;
    }
    ['name', 'company', 'email'].forEach(function (id) { $(id).addEventListener('blur', function () { if (this.value) { $('fl-' + id).classList.remove('bad'); this.removeAttribute('aria-invalid'); } }); });

    function label(id) { var s = $(id); return s.value ? s.options[s.selectedIndex].text : ''; }
    function payload() {
      return {
        name: $('name').value.trim(), company: $('company').value.trim(), email: $('email').value.trim(), phone: $('phone').value.trim(),
        contractor_type: label('segment'), role: label('role'), region: label('region'), challenge: label('challenge'), projects: $('projects').value,
        preferred_time: $('when').value, timezone: TZ.label, notes: $('notes').value.trim(), attached: (note && $('attOk').checked) ? note : '',
        source_page: fromPage, landing_page: ctx.landing || '', utm_source: get('utm_source'), utm_medium: get('utm_medium'),
        utm_campaign: get('utm_campaign'), utm_content: get('utm_content'), utm_term: get('utm_term')
      };
    }
    function showCalendar(p) {
      var u; try { u = new URL(C.bookingCalendarUrl); } catch (e) { return false; }
      u.searchParams.set('name', p.name); u.searchParams.set('email', p.email);
      if (TZ.zone) u.searchParams.set('timezone', TZ.zone);
      if (/calendly\.com/.test(u.host)) { u.searchParams.set('a1', [p.company, p.contractor_type, p.challenge].filter(Boolean).join(' · ')); u.searchParams.set('embed_domain', location.host); u.searchParams.set('embed_type', 'Inline'); }
      $('calFrame').src = u.toString(); $('f').style.display = 'none'; $('cal').style.display = 'block';
      // A request is on file already; the meeting is confirmed only when the calendar reports a created booking
      track('consultation_request_submitted', { from: fromPage, region: $('region').value || 'unknown', calendar: 'shown' });
      window.addEventListener('message', function (e) {
        var d = e.data || {}; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { d = {}; } }
        if (d.event === 'calendly.event_scheduled' || d.meetingBookSucceeded || d.type === 'bookingSuccessful' || d.type === 'bookingSuccessfulV2') finish(true);
      });
      return true;
    }
    function finish(booked) {
      submitted = true;
      $('f').style.display = 'none'; $('cal').style.display = 'none'; $('done').style.display = 'block';
      if (booked) { $('doneTitle').textContent = 'You’re booked. See you soon.'; $('doneTxt').textContent = 'A calendar invitation is on its way to your inbox.'; }
      $('done').focus(); window.scrollTo({ top: 0, behavior: 'smooth' });
      track(booked ? 'meeting_booked' : 'consultation_request_submitted', { from: fromPage, region: $('region').value || 'unknown', preferred_time: $('when').value || 'any' });
    }
    function reset(msg) {
      sent = false; $('go').disabled = false; $('goTxt').textContent = 'Book my demo';
      $('formerr').textContent = msg; $('formerr').style.display = 'block';
    }
    var sent = false, DUPKEY = 'datum_booked';
    // Duplicate guard: the same email within 24 hours is not sent twice
    function recent(email) { try { var r = JSON.parse(localStorage.getItem(DUPKEY) || '{}'); return r.e === email.toLowerCase() && Date.now() - r.t < 864e5; } catch (e) { return false; } }
    function remember(email) { try { localStorage.setItem(DUPKEY, JSON.stringify({ e: email.toLowerCase(), t: Date.now() })); } catch (e) {} }

    $('f').addEventListener('submit', function (e) {
      e.preventDefault(); $('formerr').style.display = 'none';
      if (sent) return;
      if ($('website').value) return; // spam trap: bots get no confirmation and nothing is sent
      if (!valid()) return;
      var p = payload();
      if (recent(p.email)) {
        $('formerr').textContent = 'We already have a request from ' + p.email + ' today. A specialist will be in touch shortly. To change it, email ' + SALES + '.';
        $('formerr').style.display = 'block'; track('booking_duplicate', { from: fromPage }); return;
      }
      sent = true; $('go').disabled = true; $('goTxt').textContent = 'Sending…';
      var after = function () { if (!(C.bookingCalendarUrl && showCalendar(p))) finish(false); };
      if (C.web3formsKey) {
        var LBL = { name: 'Name', company: 'Company', email: 'Work email', phone: 'Phone', contractor_type: 'Contractor type', role: 'Role', region: 'Region',
          challenge: 'Main challenge', projects: 'Active projects', preferred_time: 'Preferred time', timezone: 'Visitor timezone', notes: 'Notes from visitor',
          attached: 'Attached context', source_page: 'Booked from page', landing_page: 'First page visited', utm_source: 'UTM source', utm_medium: 'UTM medium',
          utm_campaign: 'UTM campaign', utm_content: 'UTM content', utm_term: 'UTM term' };
        var body = { access_key: C.web3formsKey, subject: 'DATUM Construction consultation request: ' + p.company + ' (' + p.name + ')' + (p.region ? ' · ' + p.region : ''),
          from_name: 'DATUM Construction website', replyto: p.email, botcheck: '' };
        Object.keys(LBL).forEach(function (k) { if (p[k]) body[LBL[k]] = p[k]; });
        fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
          .then(function (r) { return r.json(); })
          .then(function (r) { if (!r || !r.success) throw new Error((r && r.message) || 'failed'); remember(p.email); submitted = true; after(); })
          .catch(function () {
            reset((navigator.onLine === false ? 'You appear to be offline. ' : 'We couldn’t send your request just now. ') + 'Your details are still here, so please try again, or email ' + SALES + '.');
            track('booking_error', { from: fromPage });
          });
      } else {
        // No form service configured: hand over to the visitor's email app and say so honestly (nothing has been sent or booked yet)
        var lines = Object.keys(p).filter(function (k) { return p[k]; }).map(function (k) { return k.replace(/_/g, ' ') + ': ' + p[k]; });
        location.href = 'mailto:' + SALES + '?subject=' + encodeURIComponent('DATUM Construction demo request: ' + p.company) + '&body=' + encodeURIComponent(lines.join('\n'));
        reset('Your email app should open with your request filled in. Press send there to complete it, or email ' + SALES + '.');
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
