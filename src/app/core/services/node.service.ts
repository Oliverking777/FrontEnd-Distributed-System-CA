// src/app/core/services/node.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  NodeRegistrationRequest,
  NodeResponse,
  NodeListItemResponse,
  NodeDetailResponse,
  NodeUpdateRequest,
  NodeHealthResponse,
  HeartbeatRequest,
  NodeFilesResponse
} from '../models/node.model';
import { PageResponse } from '../models/common.mode';
import { getApiUrl, NODE_ENDPOINTS } from '../constants/api.constants';

/**
 * Node service
 * Handles storage node operations
 */
@Injectable({
  providedIn: 'root'
})
export class NodeService {

  constructor(private http: HttpClient) {}

  /**
   * Register new storage node
   */
  registerNode(request: NodeRegistrationRequest): Observable<NodeResponse> {
    return this.http.post<NodeResponse>(
      getApiUrl(NODE_ENDPOINTS.REGISTER),
      request
    );
  }

  /**
   * List all storage nodes
   */
  getAllNodes(
    page: number = 0,
    size: number = 20,
    sortBy: string = 'nodeName',
    sortDirection: string = 'ASC'
  ): Observable<PageResponse<NodeListItemResponse>> {
    return this.http.get<PageResponse<NodeListItemResponse>>(
      getApiUrl(NODE_ENDPOINTS.LIST),
      {
        params: { page, size, sortBy, sortDir: sortDirection }
      }
    );
  }

  /**
   * Get node details
   */
  getNodeDetails(nodeId: number): Observable<NodeDetailResponse> {
    return this.http.get<NodeDetailResponse>(
      getApiUrl(NODE_ENDPOINTS.GET_NODE(nodeId))
    );
  }

  /**
   * Update node configuration
   */
  updateNode(nodeId: number, request: NodeUpdateRequest): Observable<NodeResponse> {
    return this.http.put<NodeResponse>(
      getApiUrl(NODE_ENDPOINTS.UPDATE(nodeId)),
      request
    );
  }

  /**
   * Deregister node
   */
  deleteNode(nodeId: number): Observable<string> {
    return this.http.delete<string>(
      getApiUrl(NODE_ENDPOINTS.DELETE(nodeId))
    );
  }

  /**
   * Get node health
   */
  getNodeHealth(nodeId: number): Observable<NodeHealthResponse> {
    return this.http.get<NodeHealthResponse>(
      getApiUrl(NODE_ENDPOINTS.HEALTH(nodeId))
    );
  }

  /**
   * Send heartbeat
   */
  sendHeartbeat(request: HeartbeatRequest): Observable<string> {
    return this.http.post<string>(
      getApiUrl(NODE_ENDPOINTS.HEARTBEAT),
      request
    );
  }

  /**
   * Get files on node
   */
  getNodeFiles(nodeId: number): Observable<NodeFilesResponse> {
    return this.http.get<NodeFilesResponse>(
      getApiUrl(NODE_ENDPOINTS.FILES(nodeId))
    );
  }

  /**
   * Get node status color
   */
  getNodeStatusColor(status: string): string {
    switch (status) {
      case 'ONLINE':
        return '#4CAF50'; // Green
      case 'OFFLINE':
        return '#F44336'; // Red
      case 'MAINTENANCE':
        return '#FF9800'; // Orange
      case 'DEGRADED':
        return '#FFC107'; // Amber
      default:
        return '#9E9E9E'; // Grey
    }
  }

  /**
   * Get utilization color
   */
  getUtilizationColor(utilization: number): string {
    if (utilization >= 90) {
      return '#F44336'; // Red - Critical
    } else if (utilization >= 75) {
      return '#FF9800'; // Orange - Warning
    } else if (utilization >= 50) {
      return '#FFC107'; // Amber - Moderate
    } else {
      return '#4CAF50'; // Green - Good
    }
  }
}
