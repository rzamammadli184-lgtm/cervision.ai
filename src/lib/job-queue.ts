export interface JobPayload {
  jobId: string;
  type: 
    | 'DOCUMENT_EMBEDDING' 
    | 'CAMPAIGN_RECALCULATION' 
    | 'WEBHOOK_DISPATCH' 
    | 'ANALYTICS_AGGREGATION' 
    | 'SECURITY_EVALUATION';
  organizationId: string;
  correlationId: string;
  data: any;
  attempt: number;
  maxAttempts: number;
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'DEAD_LETTER';
  scheduledAt: string;
  completedAt?: string;
  error?: string;
}

export class JobQueueEngine {
  private static queue: JobPayload[] = [];
  private static deadLetterQueue: JobPayload[] = [];

  public static enqueue(params: {
    type: JobPayload['type'];
    organizationId: string;
    correlationId: string;
    data: any;
    maxAttempts?: number;
  }): JobPayload {
    const job: JobPayload = {
      jobId: `job_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      type: params.type,
      organizationId: params.organizationId,
      correlationId: params.correlationId,
      data: params.data,
      attempt: 0,
      maxAttempts: params.maxAttempts || 3,
      status: 'QUEUED',
      scheduledAt: new Date().toISOString(),
    };

    this.queue.push(job);
    return job;
  }

  public static getDLQ(): JobPayload[] {
    return this.deadLetterQueue;
  }

  public static getActiveJobs(): JobPayload[] {
    return this.queue;
  }

  public static async processNext(): Promise<JobPayload | null> {
    const job = this.queue.find(j => j.status === 'QUEUED');
    if (!job) return null;

    job.status = 'PROCESSING';
    job.attempt += 1;

    try {
      // Execute simulated worker
      job.status = 'COMPLETED';
      job.completedAt = new Date().toISOString();
      return job;
    } catch (err: any) {
      if (job.attempt >= job.maxAttempts) {
        job.status = 'DEAD_LETTER';
        job.error = err.message || 'Exceeded maximum retry attempts';
        this.deadLetterQueue.push(job);
        this.queue = this.queue.filter(j => j.jobId !== job.jobId);
      } else {
        job.status = 'QUEUED'; // Re-queue with backoff
      }
      return job;
    }
  }
}
