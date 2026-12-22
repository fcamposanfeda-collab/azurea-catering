import { contact } from '../data/site';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function showStatus(form: HTMLFormElement, type: 'success' | 'error', message: string) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  if (!status) return;

  status.hidden = false;
  status.textContent = message;
  status.classList.remove('contact-form__status--success', 'contact-form__status--error');
  status.classList.add(`contact-form__status--${type}`);
}

function getFieldValues(data: FormData, key: string) {
  return data
    .getAll(key)
    .map((value) => String(value).trim())
    .filter(Boolean);
}

function buildMessage(data: FormData, formType: string) {
  if (formType === 'luxury') {
    return [
      'Solicitud Luxury Experiences',
      '',
      `Nombre: ${data.get('nombre') ?? ''} ${data.get('apellidos') ?? ''}`.trim(),
      `Email: ${data.get('email') ?? ''}`,
      `Teléfono: ${data.get('telefono') ?? ''}`,
      `País: ${data.get('pais') ?? ''}`,
      `Ciudad: ${data.get('ciudad') ?? ''}`,
      '',
      `Destinos de interés: ${data.get('destinos') ?? ''}`,
      `Intereses: ${getFieldValues(data, 'intereses').join(', ') || 'No indicado'}`,
      `Fechas: ${data.get('fechas_tipo') ?? ''} — ${data.get('fechas') ?? 'Sin fechas concretas'}`,
      `Adultos: ${data.get('adultos') ?? ''}`,
      `Niños: ${data.get('ninos') ?? '0'}`,
      `Noches: ${data.get('noches') ?? 'No indicado'}`,
      `Presupuesto: ${data.get('presupuesto') ?? ''}`,
      `Llegada: ${data.get('llegada') ?? ''}`,
      '',
      'Idea del viaje:',
      `${data.get('mensaje') ?? ''}`,
      '',
      `Política de privacidad: ${data.get('privacidad') ?? 'No aceptada'}`,
    ].join('\n');
  }

  if (formType === 'dossier') {
    return [
      'Descarga del dossier de eventos privados',
      '',
      `Tipo de evento: ${data.get('evento') ?? ''}`,
      `Fecha aproximada: ${data.get('fecha') || 'No indicada'}`,
      `Invitados aproximados: ${data.get('invitados') || 'No indicado'}`,
      '',
      `Política de privacidad: ${data.get('privacidad') ?? 'No aceptada'}`,
    ].join('\n');
  }

  return [
    `Tipo de evento: ${data.get('evento') ?? ''}`,
    `Fecha aproximada: ${data.get('fecha') || 'No indicada'}`,
    `Invitados aproximados: ${data.get('invitados') || 'No indicado'}`,
    `Localidad o lugar: ${data.get('lugar') || 'No indicado'}`,
    '',
    'Detalles:',
    `${data.get('mensaje') || 'Sin comentarios'}`,
    '',
    `Política de privacidad: ${data.get('privacidad') ?? 'No aceptada'}`,
  ].join('\n');
}

function subjectFor(formType: string) {
  if (formType === 'luxury') return 'Luxury Experiences — solicitud de viaje a medida';
  if (formType === 'dossier') return 'Nuevo contacto: descarga del dossier de eventos privados';
  return 'Solicitud de presupuesto Azurea Catering';
}

async function submitWithWeb3Forms(accessKey: string, data: FormData, formType: string) {
  const payload = new FormData();
  const subject = subjectFor(formType);

  payload.append('access_key', accessKey);
  payload.append('subject', subject);
  payload.append('from_name', 'Web Azurea Catering');
  payload.append('name', `${data.get('nombre') ?? ''} ${data.get('apellidos') ?? ''}`.trim());
  payload.append('email', String(data.get('email') ?? ''));
  payload.append('phone', String(data.get('telefono') ?? ''));
  payload.append('message', buildMessage(data, formType));

  const response = await fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: payload });
  const result = (await response.json().catch(() => ({}))) as { success?: boolean | string; message?: string };

  if (!response.ok || String(result.success) !== 'true') {
    throw new Error(result.message ?? 'No se pudo enviar el formulario.');
  }
}

async function submitWithFormSubmit(data: FormData, formType: string) {
  const subject = subjectFor(formType);

  const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name: `${data.get('nombre') ?? ''} ${data.get('apellidos') ?? ''}`.trim(),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('telefono') ?? ''),
      formulario: formType === 'luxury' ? 'Luxury Experiences' : String(data.get('evento') ?? ''),
      message: buildMessage(data, formType),
      _subject: subject,
      _template: 'table',
      _captcha: 'false',
    }),
  });

  const result = (await response.json().catch(() => ({}))) as { success?: string | boolean; message?: string };

  if (!response.ok || String(result.success) !== 'true') {
    throw new Error(result.message ?? `FormSubmit respondió ${response.status}`);
  }
}

/** Si el envío falla, ofrece mandar los mismos datos por WhatsApp para no perder la solicitud. */
function showWhatsAppFallback(form: HTMLFormElement, data: FormData, formType: string) {
  const text = [
    'Hola, quiero pedir presupuesto (el formulario de la web no se envió):',
    `Nombre: ${data.get('nombre') ?? ''}`,
    `Teléfono: ${data.get('telefono') || 'No indicado'}`,
    `Email: ${data.get('email') ?? ''}`,
    buildMessage(data, formType),
  ].join('\n');
  let link = form.querySelector<HTMLAnchorElement>('[data-form-whatsapp]');
  if (!link) {
    link = document.createElement('a');
    link.dataset.formWhatsapp = '';
    link.className = 'btn btn--secondary btn--lg';
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Enviar estos datos por WhatsApp';
    form.querySelector('[data-form-status]')?.after(link);
  }
  link.href = `${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

function initContactForms(accessKey: string) {
  document.querySelectorAll<HTMLFormElement>('[data-contact-form]').forEach((form) => {
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const defaultLabel = submitButton?.textContent?.trim() ?? 'Enviar solicitud';
    const formType = form.dataset.formType ?? 'contact';

    // Mide cuánta gente empieza el formulario, para compararlo con los envíos en Umami.
    form.addEventListener(
      'focusin',
      () => window.umami?.track('Formulario empezado', { formulario: formType, pagina: window.location.pathname }),
      { once: true },
    );

    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const honeypot = form.querySelector<HTMLInputElement>('input[name="botcheck"]');
      if (honeypot?.checked) return;

      const data = new FormData(form);

      submitButton?.setAttribute('disabled', 'true');
      if (submitButton) submitButton.textContent = 'Enviando…';

      try {
        // Web3Forms como servicio principal; si falla, se intenta con FormSubmit antes de mostrar el error.
        try {
          if (!accessKey) throw new Error('Sin clave de Web3Forms');
          await submitWithWeb3Forms(accessKey, data, formType);
        } catch (web3Error) {
          console.warn('Web3Forms falló, se prueba FormSubmit:', web3Error);
          await submitWithFormSubmit(data, formType);
        }

        if (formType === 'dossier') {
          window.umami?.track('Dossier solicitado', { evento: String(data.get('evento') ?? '') });
          form.reset();
          const download = form.parentElement?.querySelector<HTMLElement>('[data-dossier-download]');
          if (download) {
            submitButton?.setAttribute('hidden', '');
            download.hidden = false;
            download.querySelector<HTMLAnchorElement>('a')?.focus();
          }
          showStatus(form, 'success', '¡Gracias! Ya puedes descargar el dossier. Te escribiremos en breve.');
          return;
        }

        window.umami?.track('Formulario enviado', {
          formulario: formType === 'luxury' ? 'Luxury Experiences' : String(data.get('evento') ?? ''),
        });
        form.reset();
        showStatus(
          form,
          'success',
          formType === 'luxury'
            ? '¡Solicitud enviada! Prepararemos una propuesta privada para tu viaje a España.'
            : '¡Solicitud enviada! Te responderemos pronto a tu correo o teléfono.',
        );
      } catch (error) {
        console.error('Error al enviar el formulario:', error);
        window.umami?.track('Formulario con error', { formulario: formType });
        showStatus(
          form,
          'error',
          `No pudimos enviar el formulario. Pulsa el botón para mandarnos los mismos datos por WhatsApp, o escríbenos a ${contact.email} o llámanos al ${contact.phoneDisplay}.`,
        );
        showWhatsAppFallback(form, data, formType);
      } finally {
        submitButton?.removeAttribute('disabled');
        if (submitButton) submitButton.textContent = defaultLabel;
      }
    });
  });
}

/** Preselecciona el tipo de evento cuando se llega desde una página de servicio (/contacto/?evento=boda). */
function preselectEventType() {
  const slug = new URLSearchParams(window.location.search).get('evento');
  if (!slug) return;
  const valueBySlug: Record<string, string> = {
    boda: 'Boda',
    comunion: 'Comunión',
    bautizo: 'Bautizo',
    celebracion: 'Cumpleaños o celebración familiar',
    empresa: 'Empresa',
  };
  const value = valueBySlug[slug];
  if (!value) return;
  document.querySelectorAll<HTMLSelectElement>('[data-evento-select]').forEach((select) => {
    select.value = value;
  });
}

preselectEventType();

/**
 * Clave pública del formulario «contact_form_azurea» de Web3Forms (envía a azureacatering@gmail.com).
 * Es pública por diseño (Web3Forms indica que puede ir en el código del navegador). El secreto de GitHub, si existe, tiene prioridad.
 */
const WEB3FORMS_PUBLIC_KEY = 'cc4ce793-7392-40a1-ae70-12f884ad9bdd';
const accessKey = import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY || WEB3FORMS_PUBLIC_KEY;

initContactForms(accessKey);
