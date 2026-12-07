import { toast } from "vue3-toastify"
import type { HandledStoreHttpActionReturn } from "./storeHttpsActionHandler"
import { AxiosError } from "axios"

const responseHandler = () => {
  const handleResponse = (response: HandledStoreHttpActionReturn<unknown> | string) => {
    if (typeof response === 'string') {
      toast.error(response)
      return
    }

    if (response.success) {
      toast.success('Success')
    } else if (response.error) {
      const error = response.error

      if(error instanceof AxiosError) {
        if(error.response?.data) {
          const code = error.response.statusCode || error.response.status
          const type = error.response.data.error;
          const message = error.response.data.message;
          
          toast.error(`[${code}: ${type}] ${message}`)
        } else {
          toast.error(`Error: ${error.message}`)
        }
      }
    }
  }

  return handleResponse
}

export default responseHandler