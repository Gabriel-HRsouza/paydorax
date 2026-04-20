'use client'
import { useToast } from '@/components/ui/use-toast'
import { Button } from '@/components/ui/button'

export default function TestToast() {
  const { toast } = useToast()

  return (
    <div className="p-8 space-y-4">
      <Button 
        onClick={() => toast({
          title: "Pagamento Aprovado!",
          description: "R$ 1.250,00 creditado na sua conta.",
          variant: "default",
        })}
      >
        Teste Success
      </Button>
      
      <Button 
        variant="destructive"
        onClick={() => toast({
          title: "Erro",
          description: "Transação recusada por suspeita de fraude.",
          variant: "destructive",
        })}
      >
        Teste Error
      </Button>
    </div>
  )
}