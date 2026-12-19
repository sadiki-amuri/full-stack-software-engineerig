import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search || !search.trim()) {
      return this.communities;
    }

    const query = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" not found`);
    }
    return community;
  }

  create(data: { name: string; description: string; type: string }): Community {
    const newCommunity: Community = {
      id: crypto.randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };

    this.communities.push(newCommunity);
    return newCommunity;
  }
}
