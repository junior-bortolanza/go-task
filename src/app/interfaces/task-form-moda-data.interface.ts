import { ITaskFormControls } from './taks-form-controls.interface';

export interface ITaksFormModalData {
  mode: 'create' | 'edit';
  formValues: ITaskFormControls;
}
