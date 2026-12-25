import { addIcons } from 'ionicons'; 
import {   
  schoolOutline, 
  listOutline, 
  personAddOutline,
  mailOutline, 
} from 'ionicons/icons'; 
 
export function registerAppIcons(): void { 
  addIcons({ 
    'school-outline': schoolOutline, 
    'list-outline' : listOutline,  
    'person-add-outline' : personAddOutline,
    'mail-outline' : mailOutline
  }); 
} 
