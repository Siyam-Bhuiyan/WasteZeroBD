import { NextResponse } from 'next/server';
import { updateServiceStatus } from '@/utils/db/actions';

export async function PATCH(request: Request) {
  try {
    const { serviceId, status } = await request.json();
    if (!serviceId || !status) {
      return NextResponse.json({ error: 'serviceId and status are required' }, { status: 400 });
    }
    const updatedService = await updateServiceStatus(serviceId, status);
    if (!updatedService) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Service status updated', updatedService });
  } catch (error) {
    console.error('Error updating service status:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
