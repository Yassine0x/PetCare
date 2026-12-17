import { Formik, type FormikConfig } from 'formik';

export type AppFormProps<Values extends object> = Pick<
  FormikConfig<Values>, 'initialValues' | 'onSubmit' | 'validationSchema' | 'children'>;
export default function AppForm<Values extends object>({
  initialValues, onSubmit, validationSchema, children,
}: AppFormProps<Values>) {
  return <Formik<Values> initialValues={initialValues} onSubmit={onSubmit} validationSchema={validationSchema}>
    {typeof children === 'function' ? children : <>{children}</>}
  </Formik>;
}
