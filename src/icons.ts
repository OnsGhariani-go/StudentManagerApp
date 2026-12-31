import { addIcons } from 'ionicons'; 
import {   
  schoolOutline, 
  listOutline, 
  personAddOutline,
  mailOutline, 
  arrowBackOutline,
  saveOutline,
  calendarOutline,
  imagesOutline,
} from 'ionicons/icons'; 
 
export function registerAppIcons(): void { 
  addIcons({ 
    'school-outline': schoolOutline, 
    'list-outline' : listOutline,  
    'person-add-outline' : personAddOutline,
    'mail-outline' : mailOutline,
    'arrow-back-outline' : arrowBackOutline,
    'save-outline' : saveOutline,
    'calendar-outline' : calendarOutline,
    'images-outline' : imagesOutline,
  }); 
} 
