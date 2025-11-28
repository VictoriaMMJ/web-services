// src/components/AsyncData.jsx
import Loader from './Loader';

import Error from './Error';

export function AsyncData({
  loading, 
  error, 
  children,
}) {

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Error error={error} /> 
      {children}
    </>
  );
}

export default AsyncData
