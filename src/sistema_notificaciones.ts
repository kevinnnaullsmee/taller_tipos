type NotificacionEmail = {
  tipo: "email";
  destinatario: string;
  asunto: string;
  mensaje: string;
};

type NotificacionSMS = {
  tipo: "sms";
  numero: string;
  mensaje: string;
};

type NotificacionPush = {
  tipo: "push";
  dispositivoId: string;
  titulo: string;
  cuerpo: string;
};

type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;

function enviarNotificacion(notificacion: Notificacion) {
  switch (notificacion.tipo) {
    case "email":
      console.log(
        ` Enviando EMAIL a ${notificacion.destinatario} con asunto "${notificacion.asunto}"`
      );
      break;

    case "sms":
      console.log(` Enviando SMS a ${notificacion.numero}: "${notificacion.mensaje}"`);
      break;

    case "push":
      console.log(
        ` Enviando PUSH al usuario ${notificacion.dispositivoId}: "${notificacion.titulo}"`
      );
      break;

    default:
      console.log("No se reconoce ese tipo de notificacion.");
  }
}

const email: NotificacionEmail = {
  tipo: "email",
  destinatario: "kevinchinchilla2021@gmail.com",
  asunto: "Bienvenido",
  mensaje: "Gracias por registrarse ",
};

const sms: NotificacionSMS = {
  tipo: "sms",
  numero: "3001234567",
  mensaje: "Tu código es 1234",
};

const push: NotificacionPush = {
  tipo: "push",
  dispositivoId: "android332",
  titulo: "Actualizacion disponible",
  cuerpo: "Actuliza la version ahora",
};

enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);
