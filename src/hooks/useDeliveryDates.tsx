/*
 * Use Delivery Dates encapsula reglas de negocio reutilizables dentro de un hook para que los componentes se mantengan limpios.
 * Use Delivery Dates abstrae la interacción con APIs o side-effects para que las vistas sólo piensen en renderizar.
 */
// Hook use Delivery Dates: ofrece una API declarativa para consumir la funcionalidad encapsulada.
import { addDays, format } from "date-fns";
import { es } from "date-fns/locale";

// Hook useDeliveryDates: expone una API reutilizable para encapsular lógica fuera del JSX.
export const useDeliveryDates = () => {
  const today = new Date();

  const getDeliveryDate = (daysToAdd: number) => {
    const deliveryDate = addDays(today, daysToAdd);
    const dayName = format(deliveryDate, "EEEE", { locale: es });
    const fullDate = format(deliveryDate, "EEEE d 'de' MMMM", { locale: es });
    
    // Capitalizar primera letra
    const capitalizedDayName = dayName.charAt(0).toUpperCase() + dayName.slice(1);
    const capitalizedFullDate = fullDate.charAt(0).toUpperCase() + fullDate.slice(1);

    return {
      dayName: capitalizedDayName,
      fullDate: capitalizedFullDate,
    };
  };

  const option1 = getDeliveryDate(3);
  const option2 = getDeliveryDate(5);
  const option3 = getDeliveryDate(8);

  return {
    deliveryDates: [
      {
        id: "option1",
        label: option1.dayName,
        date: option1.fullDate,
      },
      {
        id: "option2",
        label: option2.dayName,
        date: option2.fullDate,
      },
      {
        id: "option3",
        label: option3.dayName,
        date: option3.fullDate,
      },
    ],
  };
};
