import React, { useState } from 'react';
import { CreditCard, AlertCircle, CheckCircle, Clock, Download } from 'lucide-react';

export default function Payments() {
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);

  const payments = [
    {
      id: '1',
      concept: 'Colegiatura Enero 2024',
      amount: 2500,
      dueDate: '2024-01-30',
      status: 'pending',
      description: 'Pago de colegiatura correspondiente al mes de enero 2024'
    },
    {
      id: '2',
      concept: 'Seguro Escolar 2024',
      amount: 450,
      dueDate: '2024-02-15',
      status: 'pending',
      description: 'Seguro médico escolar para el año 2024'
    },
    {
      id: '3',
      concept: 'Colegiatura Diciembre 2023',
      amount: 2500,
      dueDate: '2023-12-30',
      status: 'paid',
      paymentDate: '2023-12-28',
      description: 'Pago de colegiatura correspondiente al mes de diciembre 2023'
    },
    {
      id: '4',
      concept: 'Laboratorio de Computación',
      amount: 300,
      dueDate: '2024-01-15',
      status: 'overdue',
      description: 'Cuota de laboratorio de computación semestre otoño 2024'
    },
    {
      id: '5',
      concept: 'Colegiatura Noviembre 2023',
      amount: 2500,
      dueDate: '2023-11-30',
      status: 'paid',
      paymentDate: '2023-11-25',
      description: 'Pago de colegiatura correspondiente al mes de noviembre 2023'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle className="w-3 h-3 mr-1" />
          Pagado
        </span>;
      case 'pending':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
          <Clock className="w-3 h-3 mr-1" />
          Pendiente
        </span>;
      case 'overdue':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <AlertCircle className="w-3 h-3 mr-1" />
          Vencido
        </span>;
      default:
        return null;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handlePayment = (paymentId: string) => {
    alert(`Redirigiendo al portal de pagos para el concepto seleccionado...`);
  };

  const pendingTotal = payments
    .filter(p => p.status === 'pending' || p.status === 'overdue')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Estado de Cuenta</h1>
        <p className="text-gray-600">Consulta y gestiona tus pagos de colegiatura</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-red-100 rounded-lg p-3 mr-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pagos Pendientes</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(pendingTotal)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 rounded-lg p-3 mr-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Pagos Realizados</p>
              <p className="text-2xl font-bold text-green-600">
                {payments.filter(p => p.status === 'paid').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 rounded-lg p-3 mr-4">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Próximo Vencimiento</p>
              <p className="text-lg font-bold text-gray-900">30 Enero</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Historial de Pagos</h3>
        </div>

        <div className="divide-y divide-gray-200">
          {payments.map((payment) => (
            <div key={payment.id} className="p-6 hover:bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-medium text-gray-900">{payment.concept}</h4>
                    {getStatusBadge(payment.status)}
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{payment.description}</p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Monto:</span> {formatCurrency(payment.amount)}
                    </div>
                    <div>
                      <span className="font-medium">Vencimiento:</span> {formatDate(payment.dueDate)}
                    </div>
                    {payment.paymentDate && (
                      <div>
                        <span className="font-medium">Pagado:</span> {formatDate(payment.paymentDate)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="ml-6 flex space-x-2">
                  {payment.status === 'paid' ? (
                    <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <Download className="w-4 h-4 mr-2" />
                      Recibo
                    </button>
                  ) : (
                    <button
                      onClick={() => handlePayment(payment.id)}
                      className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-[#a10101] hover:bg-[#8b0000]"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      Pagar
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-blue-900 mb-3">Métodos de Pago Disponibles</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <h5 className="font-medium mb-2">Pago en Línea</h5>
            <ul className="space-y-1">
              <li>• Tarjetas de crédito y débito</li>
              <li>• Transferencia bancaria</li>
              <li>• PayPal</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium mb-2">Pago Presencial</h5>
            <ul className="space-y-1">
              <li>• Caja de la universidad</li>
              <li>• Bancos afiliados</li>
              <li>• Tiendas de conveniencia</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}