export type IQueryFieldType =
  | 'Text'
  | 'Number'
  | 'DateTime'
  | 'Guid'
  | 'MultiChoice'
  | 'Lookup'
  | 'Membership'
  | 'User'
  | 'Boolean'
  | 'Counter'
  | 'URL'
  | 'Computed'
  | 'ContentTypeId'
  | 'File'
  | 'Integer'
  | 'Choice';

export interface IQueryField {
  name: string,
  value: string,
  type?: string,
  joinBy?: "And" | "Or";
  groupName?: string;
  groupJoinBy?: "And" | "Or";
  comparer: | 'BeginsWith'
  | 'Contains'
  | 'DateRangesOverlap'
  | 'Eq'
  | 'IDEq'
  | 'Geq'
  | 'Gt'
  | 'Includes'
  | 'IsNotNull'
  | 'IsNull'
  | 'Leq'
  | 'Lt'
  | 'Neq'
  | 'NotIncludes'
  | 'Values'
  | 'CurrentUserGroups'
  | 'E:';
  includeTimeValue?: boolean;
  /**
   * Optional parameter - will be used to join with existing query using provided operation
   */
  joinWith?: "And" | "Or";
}