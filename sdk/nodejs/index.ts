import axios from 'axios'

export class PaydoraX {
  private apiKey: string
  private baseURL: string = 'https://api.paydorax.com/v1'

  constructor(apiKey: string) {
    this.apiKey = apiKey
  }

  async createPayment(data: {
    merchantId: string
    value: number
    method: 'pix' | 'credit_card' | 'boleto' | 'crypto'
    description?: string
  }) {
    const response = await axios.post(`${this.baseURL}/payments`, data, {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      }
    })
    return response.data
  }

  async generatePix(value: number, merchantId: string) {
    const response = await axios.post(`${this.baseURL}/payments/pix`, {
      value,
      merchantId
    }, {
      headers: { 'Authorization': `Bearer ${this.apiKey}` }
    })
    return response.data
  }
}

// Uso:
// const paydora = new PaydoraX('sk_live_1234567890abcdef')
// const payment = await paydora.createPayment({
//   merchantId: 'merchant_123',
//   value: 100.00,
//   method: 'pix'
// })