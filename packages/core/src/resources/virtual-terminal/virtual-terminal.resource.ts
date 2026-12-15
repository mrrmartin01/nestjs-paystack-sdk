import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreateVirtualTerminalRequest,
  ListVirtualTerminalsQuery,
  UpdateVirtualTerminalRequest,
  VirtualTerminal,
  VirtualTerminalDestinationsRequest,
  VirtualTerminalSplitCodeRequest,
} from './virtual-terminal.types.js';

/**
 * Virtual Terminal API resource.
 * @see https://paystack.com/docs/api/virtual-terminal/
 */
export class VirtualTerminalResource extends BaseResource {
  /** Create a virtual terminal. */
  create(body: CreateVirtualTerminalRequest): Promise<PaystackResponse<VirtualTerminal>> {
    return this.post<VirtualTerminal>('/virtual_terminal', body);
  }

  /** List virtual terminals. */
  list(query?: ListVirtualTerminalsQuery): Promise<PaystackResponse<VirtualTerminal[]>> {
    return this.get<VirtualTerminal[]>(
      '/virtual_terminal',
      query as Record<string, unknown> | undefined,
    );
  }

  /** Fetch a virtual terminal by code. */
  fetch(code: string): Promise<PaystackResponse<VirtualTerminal>> {
    return this.get<VirtualTerminal>(`/virtual_terminal/${encodePathSegment(code)}`);
  }

  /** Update a virtual terminal. */
  update(code: string, body: UpdateVirtualTerminalRequest): Promise<PaystackResponse<unknown>> {
    return this.put<unknown>(`/virtual_terminal/${encodePathSegment(code)}`, body);
  }

  /** Deactivate a virtual terminal. */
  deactivate(code: string): Promise<PaystackResponse<unknown>> {
    return this.put<unknown>(`/virtual_terminal/${encodePathSegment(code)}/deactivate`);
  }

  /** Assign destinations (WhatsApp numbers) to a virtual terminal. */
  assignDestination(
    code: string,
    body: VirtualTerminalDestinationsRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(
      `/virtual_terminal/${encodePathSegment(code)}/destination/assign`,
      body,
    );
  }

  /** Unassign destinations from a virtual terminal. */
  unassignDestination(
    code: string,
    body: VirtualTerminalDestinationsRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(
      `/virtual_terminal/${encodePathSegment(code)}/destination/unassign`,
      body,
    );
  }

  /** Add a split code to a virtual terminal. */
  addSplitCode(
    code: string,
    body: VirtualTerminalSplitCodeRequest,
  ): Promise<PaystackResponse<VirtualTerminal>> {
    return this.post<VirtualTerminal>(
      `/virtual_terminal/${encodePathSegment(code)}/split_code`,
      body,
    );
  }

  /** Remove a split code from a virtual terminal. */
  removeSplitCode(
    code: string,
    body: VirtualTerminalSplitCodeRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.delete<unknown>(`/virtual_terminal/${encodePathSegment(code)}/split_code`, body);
  }
}
