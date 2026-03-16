import React from 'react'
import { ClipLoader } from "react-spinners"

const Spinner = ({ loading }) => {
  return (
    <div className="spinner">

      <ClipLoader
        color="#2563eb"
        loading={loading}
        size={50}
      />

    </div>
  )
}

export default Spinner