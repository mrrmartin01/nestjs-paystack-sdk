import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CommissionTerminalRequest,
  DecommissionTerminalRequest,
  ListTerminalsQuery,
  SendTerminalEventRequest,
  Terminal,
  TerminalEventResult,
  TerminalPresence,
  UpdateTerminalRequest,
} from './terminal.types.js';

/**
 * Terminal API resource.
 * @see https://paystack.com/docs/api/terminal/
 */
export class TerminalResource extends BaseResource {
  /** Send an event from your application to a Paystack Terminal. */
  sendEvent(
    terminalId: string | number,
    body: SendTerminalEventRequest,
  ): Promise<PaystackResponse<TerminalEventResult>> {
    return this.post<TerminalEventResult>(`/terminal/${encodePathSegment(terminalId)}/event`, body);
  }

  /** Check the availability of a Terminal before sending an event. */
  fetchPresence(terminalId: string | number): Promise<PaystackResponse<TerminalPresence>> {
    return this.get<TerminalPresence>(`/terminal/${encodePathSegment(terminalId)}/presence`);
  }

  /** List Terminals available on your integration. */
  list(query?: ListTerminalsQuery): Promise<PaystackResponse<Terminal[]>> {
    return this.get<Terminal[]>('/terminal', query as Record<string, unknown> | undefined);
  }

  /** Fetch the details of a Terminal. */
  fetch(terminalId: string | number): Promise<PaystackResponse<Terminal>> {
    return this.get<Terminal>(`/terminal/${encodePathSegment(terminalId)}`);
  }

  /** Update the details of a Terminal. */
  update(
    terminalId: string | number,
    body: UpdateTerminalRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.put<unknown>(`/terminal/${encodePathSegment(terminalId)}`, body);
  }

  /** Activate your debug device by linking it to your integration. */
  commission(body: CommissionTerminalRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/terminal/commission_device', body);
  }

  /** Unlink your debug device from your integration. */
  decommission(body: DecommissionTerminalRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/terminal/decommission_device', body);
  }
}
