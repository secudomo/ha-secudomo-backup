var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/external.js
var external_exports = {};
__export(external_exports, {
  BRAND: () => BRAND,
  DIRTY: () => DIRTY,
  EMPTY_PATH: () => EMPTY_PATH,
  INVALID: () => INVALID,
  NEVER: () => NEVER,
  OK: () => OK,
  ParseStatus: () => ParseStatus,
  Schema: () => ZodType,
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBigInt: () => ZodBigInt,
  ZodBoolean: () => ZodBoolean,
  ZodBranded: () => ZodBranded,
  ZodCatch: () => ZodCatch,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodEffects: () => ZodEffects,
  ZodEnum: () => ZodEnum,
  ZodError: () => ZodError,
  ZodFirstPartyTypeKind: () => ZodFirstPartyTypeKind,
  ZodFunction: () => ZodFunction,
  ZodIntersection: () => ZodIntersection,
  ZodIssueCode: () => ZodIssueCode,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNativeEnum: () => ZodNativeEnum,
  ZodNever: () => ZodNever,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodParsedType: () => ZodParsedType,
  ZodPipeline: () => ZodPipeline,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSchema: () => ZodType,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodSymbol: () => ZodSymbol,
  ZodTransformer: () => ZodEffects,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  addIssueToContext: () => addIssueToContext,
  any: () => anyType,
  array: () => arrayType,
  bigint: () => bigIntType,
  boolean: () => booleanType,
  coerce: () => coerce,
  custom: () => custom,
  date: () => dateType,
  datetimeRegex: () => datetimeRegex,
  defaultErrorMap: () => en_default,
  discriminatedUnion: () => discriminatedUnionType,
  effect: () => effectsType,
  enum: () => enumType,
  function: () => functionType,
  getErrorMap: () => getErrorMap,
  getParsedType: () => getParsedType,
  instanceof: () => instanceOfType,
  intersection: () => intersectionType,
  isAborted: () => isAborted,
  isAsync: () => isAsync,
  isDirty: () => isDirty,
  isValid: () => isValid,
  late: () => late,
  lazy: () => lazyType,
  literal: () => literalType,
  makeIssue: () => makeIssue,
  map: () => mapType,
  nan: () => nanType,
  nativeEnum: () => nativeEnumType,
  never: () => neverType,
  null: () => nullType,
  nullable: () => nullableType,
  number: () => numberType,
  object: () => objectType,
  objectUtil: () => objectUtil,
  oboolean: () => oboolean,
  onumber: () => onumber,
  optional: () => optionalType,
  ostring: () => ostring,
  pipeline: () => pipelineType,
  preprocess: () => preprocessType,
  promise: () => promiseType,
  quotelessJson: () => quotelessJson,
  record: () => recordType,
  set: () => setType,
  setErrorMap: () => setErrorMap,
  strictObject: () => strictObjectType,
  string: () => stringType,
  symbol: () => symbolType,
  transformer: () => effectsType,
  tuple: () => tupleType,
  undefined: () => undefinedType,
  union: () => unionType,
  unknown: () => unknownType,
  util: () => util,
  void: () => voidType
});

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/util.js
var util;
(function(util2) {
  util2.assertEqual = (_) => {
  };
  function assertIs(_arg) {
  }
  util2.assertIs = assertIs;
  function assertNever(_x) {
    throw new Error();
  }
  util2.assertNever = assertNever;
  util2.arrayToEnum = (items) => {
    const obj = {};
    for (const item of items) {
      obj[item] = item;
    }
    return obj;
  };
  util2.getValidEnumValues = (obj) => {
    const validKeys = util2.objectKeys(obj).filter((k) => typeof obj[obj[k]] !== "number");
    const filtered = {};
    for (const k of validKeys) {
      filtered[k] = obj[k];
    }
    return util2.objectValues(filtered);
  };
  util2.objectValues = (obj) => {
    return util2.objectKeys(obj).map(function(e) {
      return obj[e];
    });
  };
  util2.objectKeys = typeof Object.keys === "function" ? (obj) => Object.keys(obj) : (object) => {
    const keys = [];
    for (const key in object) {
      if (Object.prototype.hasOwnProperty.call(object, key)) {
        keys.push(key);
      }
    }
    return keys;
  };
  util2.find = (arr, checker) => {
    for (const item of arr) {
      if (checker(item))
        return item;
    }
    return void 0;
  };
  util2.isInteger = typeof Number.isInteger === "function" ? (val) => Number.isInteger(val) : (val) => typeof val === "number" && Number.isFinite(val) && Math.floor(val) === val;
  function joinValues(array, separator = " | ") {
    return array.map((val) => typeof val === "string" ? `'${val}'` : val).join(separator);
  }
  util2.joinValues = joinValues;
  util2.jsonStringifyReplacer = (_, value) => {
    if (typeof value === "bigint") {
      return value.toString();
    }
    return value;
  };
})(util || (util = {}));
var objectUtil;
(function(objectUtil2) {
  objectUtil2.mergeShapes = (first, second) => {
    return {
      ...first,
      ...second
      // second overwrites first
    };
  };
})(objectUtil || (objectUtil = {}));
var ZodParsedType = util.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]);
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return ZodParsedType.undefined;
    case "string":
      return ZodParsedType.string;
    case "number":
      return Number.isNaN(data) ? ZodParsedType.nan : ZodParsedType.number;
    case "boolean":
      return ZodParsedType.boolean;
    case "function":
      return ZodParsedType.function;
    case "bigint":
      return ZodParsedType.bigint;
    case "symbol":
      return ZodParsedType.symbol;
    case "object":
      if (Array.isArray(data)) {
        return ZodParsedType.array;
      }
      if (data === null) {
        return ZodParsedType.null;
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return ZodParsedType.promise;
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return ZodParsedType.map;
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return ZodParsedType.set;
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return ZodParsedType.date;
      }
      return ZodParsedType.object;
    default:
      return ZodParsedType.unknown;
  }
};

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/ZodError.js
var ZodIssueCode = util.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
var quotelessJson = (obj) => {
  const json = JSON.stringify(obj, null, 2);
  return json.replace(/"([^"]+)":/g, "$1:");
};
var ZodError = class _ZodError extends Error {
  get errors() {
    return this.issues;
  }
  constructor(issues) {
    super();
    this.issues = [];
    this.addIssue = (sub) => {
      this.issues = [...this.issues, sub];
    };
    this.addIssues = (subs = []) => {
      this.issues = [...this.issues, ...subs];
    };
    const actualProto = new.target.prototype;
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(this, actualProto);
    } else {
      this.__proto__ = actualProto;
    }
    this.name = "ZodError";
    this.issues = issues;
  }
  format(_mapper) {
    const mapper = _mapper || function(issue) {
      return issue.message;
    };
    const fieldErrors = { _errors: [] };
    const processError = (error) => {
      for (const issue of error.issues) {
        if (issue.code === "invalid_union") {
          issue.unionErrors.map(processError);
        } else if (issue.code === "invalid_return_type") {
          processError(issue.returnTypeError);
        } else if (issue.code === "invalid_arguments") {
          processError(issue.argumentsError);
        } else if (issue.path.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < issue.path.length) {
            const el = issue.path[i];
            const terminal = i === issue.path.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    };
    processError(this);
    return fieldErrors;
  }
  static assert(value) {
    if (!(value instanceof _ZodError)) {
      throw new Error(`Not a ZodError: ${value}`);
    }
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, util.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(mapper = (issue) => issue.message) {
    const fieldErrors = {};
    const formErrors = [];
    for (const sub of this.issues) {
      if (sub.path.length > 0) {
        const firstEl = sub.path[0];
        fieldErrors[firstEl] = fieldErrors[firstEl] || [];
        fieldErrors[firstEl].push(mapper(sub));
      } else {
        formErrors.push(mapper(sub));
      }
    }
    return { formErrors, fieldErrors };
  }
  get formErrors() {
    return this.flatten();
  }
};
ZodError.create = (issues) => {
  const error = new ZodError(issues);
  return error;
};

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/locales/en.js
var errorMap = (issue, _ctx) => {
  let message4;
  switch (issue.code) {
    case ZodIssueCode.invalid_type:
      if (issue.received === ZodParsedType.undefined) {
        message4 = "Required";
      } else {
        message4 = `Expected ${issue.expected}, received ${issue.received}`;
      }
      break;
    case ZodIssueCode.invalid_literal:
      message4 = `Invalid literal value, expected ${JSON.stringify(issue.expected, util.jsonStringifyReplacer)}`;
      break;
    case ZodIssueCode.unrecognized_keys:
      message4 = `Unrecognized key(s) in object: ${util.joinValues(issue.keys, ", ")}`;
      break;
    case ZodIssueCode.invalid_union:
      message4 = `Invalid input`;
      break;
    case ZodIssueCode.invalid_union_discriminator:
      message4 = `Invalid discriminator value. Expected ${util.joinValues(issue.options)}`;
      break;
    case ZodIssueCode.invalid_enum_value:
      message4 = `Invalid enum value. Expected ${util.joinValues(issue.options)}, received '${issue.received}'`;
      break;
    case ZodIssueCode.invalid_arguments:
      message4 = `Invalid function arguments`;
      break;
    case ZodIssueCode.invalid_return_type:
      message4 = `Invalid function return type`;
      break;
    case ZodIssueCode.invalid_date:
      message4 = `Invalid date`;
      break;
    case ZodIssueCode.invalid_string:
      if (typeof issue.validation === "object") {
        if ("includes" in issue.validation) {
          message4 = `Invalid input: must include "${issue.validation.includes}"`;
          if (typeof issue.validation.position === "number") {
            message4 = `${message4} at one or more positions greater than or equal to ${issue.validation.position}`;
          }
        } else if ("startsWith" in issue.validation) {
          message4 = `Invalid input: must start with "${issue.validation.startsWith}"`;
        } else if ("endsWith" in issue.validation) {
          message4 = `Invalid input: must end with "${issue.validation.endsWith}"`;
        } else {
          util.assertNever(issue.validation);
        }
      } else if (issue.validation !== "regex") {
        message4 = `Invalid ${issue.validation}`;
      } else {
        message4 = "Invalid";
      }
      break;
    case ZodIssueCode.too_small:
      if (issue.type === "array")
        message4 = `Array must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `more than`} ${issue.minimum} element(s)`;
      else if (issue.type === "string")
        message4 = `String must contain ${issue.exact ? "exactly" : issue.inclusive ? `at least` : `over`} ${issue.minimum} character(s)`;
      else if (issue.type === "number")
        message4 = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "bigint")
        message4 = `Number must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${issue.minimum}`;
      else if (issue.type === "date")
        message4 = `Date must be ${issue.exact ? `exactly equal to ` : issue.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(issue.minimum))}`;
      else
        message4 = "Invalid input";
      break;
    case ZodIssueCode.too_big:
      if (issue.type === "array")
        message4 = `Array must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `less than`} ${issue.maximum} element(s)`;
      else if (issue.type === "string")
        message4 = `String must contain ${issue.exact ? `exactly` : issue.inclusive ? `at most` : `under`} ${issue.maximum} character(s)`;
      else if (issue.type === "number")
        message4 = `Number must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "bigint")
        message4 = `BigInt must be ${issue.exact ? `exactly` : issue.inclusive ? `less than or equal to` : `less than`} ${issue.maximum}`;
      else if (issue.type === "date")
        message4 = `Date must be ${issue.exact ? `exactly` : issue.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(issue.maximum))}`;
      else
        message4 = "Invalid input";
      break;
    case ZodIssueCode.custom:
      message4 = `Invalid input`;
      break;
    case ZodIssueCode.invalid_intersection_types:
      message4 = `Intersection results could not be merged`;
      break;
    case ZodIssueCode.not_multiple_of:
      message4 = `Number must be a multiple of ${issue.multipleOf}`;
      break;
    case ZodIssueCode.not_finite:
      message4 = "Number must be finite";
      break;
    default:
      message4 = _ctx.defaultError;
      util.assertNever(issue);
  }
  return { message: message4 };
};
var en_default = errorMap;

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/errors.js
var overrideErrorMap = en_default;
function setErrorMap(map) {
  overrideErrorMap = map;
}
function getErrorMap() {
  return overrideErrorMap;
}

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/parseUtil.js
var makeIssue = (params) => {
  const { data, path: path4, errorMaps, issueData } = params;
  const fullPath = [...path4, ...issueData.path || []];
  const fullIssue = {
    ...issueData,
    path: fullPath
  };
  if (issueData.message !== void 0) {
    return {
      ...issueData,
      path: fullPath,
      message: issueData.message
    };
  }
  let errorMessage = "";
  const maps = errorMaps.filter((m) => !!m).slice().reverse();
  for (const map of maps) {
    errorMessage = map(fullIssue, { data, defaultError: errorMessage }).message;
  }
  return {
    ...issueData,
    path: fullPath,
    message: errorMessage
  };
};
var EMPTY_PATH = [];
function addIssueToContext(ctx, issueData) {
  const overrideMap = getErrorMap();
  const issue = makeIssue({
    issueData,
    data: ctx.data,
    path: ctx.path,
    errorMaps: [
      ctx.common.contextualErrorMap,
      // contextual error map is first priority
      ctx.schemaErrorMap,
      // then schema-bound map if available
      overrideMap,
      // then global override map
      overrideMap === en_default ? void 0 : en_default
      // then global default map
    ].filter((x) => !!x)
  });
  ctx.common.issues.push(issue);
}
var ParseStatus = class _ParseStatus {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid")
      this.value = "dirty";
  }
  abort() {
    if (this.value !== "aborted")
      this.value = "aborted";
  }
  static mergeArray(status, results) {
    const arrayValue = [];
    for (const s of results) {
      if (s.status === "aborted")
        return INVALID;
      if (s.status === "dirty")
        status.dirty();
      arrayValue.push(s.value);
    }
    return { status: status.value, value: arrayValue };
  }
  static async mergeObjectAsync(status, pairs) {
    const syncPairs = [];
    for (const pair of pairs) {
      const key = await pair.key;
      const value = await pair.value;
      syncPairs.push({
        key,
        value
      });
    }
    return _ParseStatus.mergeObjectSync(status, syncPairs);
  }
  static mergeObjectSync(status, pairs) {
    const finalObject = {};
    for (const pair of pairs) {
      const { key, value } = pair;
      if (key.status === "aborted")
        return INVALID;
      if (value.status === "aborted")
        return INVALID;
      if (key.status === "dirty")
        status.dirty();
      if (value.status === "dirty")
        status.dirty();
      if (key.value !== "__proto__" && (typeof value.value !== "undefined" || pair.alwaysSet)) {
        finalObject[key.value] = value.value;
      }
    }
    return { status: status.value, value: finalObject };
  }
};
var INVALID = Object.freeze({
  status: "aborted"
});
var DIRTY = (value) => ({ status: "dirty", value });
var OK = (value) => ({ status: "valid", value });
var isAborted = (x) => x.status === "aborted";
var isDirty = (x) => x.status === "dirty";
var isValid = (x) => x.status === "valid";
var isAsync = (x) => typeof Promise !== "undefined" && x instanceof Promise;

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/helpers/errorUtil.js
var errorUtil;
(function(errorUtil2) {
  errorUtil2.errToObj = (message4) => typeof message4 === "string" ? { message: message4 } : message4 || {};
  errorUtil2.toString = (message4) => typeof message4 === "string" ? message4 : message4?.message;
})(errorUtil || (errorUtil = {}));

// ../../../../../node_modules/.pnpm/zod@3.25.76/node_modules/zod/v3/types.js
var ParseInputLazyPath = class {
  constructor(parent, value, path4, key) {
    this._cachedPath = [];
    this.parent = parent;
    this.data = value;
    this._path = path4;
    this._key = key;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (Array.isArray(this._key)) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
};
var handleResult = (ctx, result) => {
  if (isValid(result)) {
    return { success: true, data: result.value };
  } else {
    if (!ctx.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error)
          return this._error;
        const error = new ZodError(ctx.common.issues);
        this._error = error;
        return this._error;
      }
    };
  }
};
function processCreateParams(params) {
  if (!params)
    return {};
  const { errorMap: errorMap2, invalid_type_error, required_error, description } = params;
  if (errorMap2 && (invalid_type_error || required_error)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (errorMap2)
    return { errorMap: errorMap2, description };
  const customMap = (iss, ctx) => {
    const { message: message4 } = params;
    if (iss.code === "invalid_enum_value") {
      return { message: message4 ?? ctx.defaultError };
    }
    if (typeof ctx.data === "undefined") {
      return { message: message4 ?? required_error ?? ctx.defaultError };
    }
    if (iss.code !== "invalid_type")
      return { message: ctx.defaultError };
    return { message: message4 ?? invalid_type_error ?? ctx.defaultError };
  };
  return { errorMap: customMap, description };
}
var ZodType = class {
  get description() {
    return this._def.description;
  }
  _getType(input) {
    return getParsedType(input.data);
  }
  _getOrReturnCtx(input, ctx) {
    return ctx || {
      common: input.parent.common,
      data: input.data,
      parsedType: getParsedType(input.data),
      schemaErrorMap: this._def.errorMap,
      path: input.path,
      parent: input.parent
    };
  }
  _processInputParams(input) {
    return {
      status: new ParseStatus(),
      ctx: {
        common: input.parent.common,
        data: input.data,
        parsedType: getParsedType(input.data),
        schemaErrorMap: this._def.errorMap,
        path: input.path,
        parent: input.parent
      }
    };
  }
  _parseSync(input) {
    const result = this._parse(input);
    if (isAsync(result)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return result;
  }
  _parseAsync(input) {
    const result = this._parse(input);
    return Promise.resolve(result);
  }
  parse(data, params) {
    const result = this.safeParse(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  safeParse(data, params) {
    const ctx = {
      common: {
        issues: [],
        async: params?.async ?? false,
        contextualErrorMap: params?.errorMap
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const result = this._parseSync({ data, path: ctx.path, parent: ctx });
    return handleResult(ctx, result);
  }
  "~validate"(data) {
    const ctx = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    if (!this["~standard"].async) {
      try {
        const result = this._parseSync({ data, path: [], parent: ctx });
        return isValid(result) ? {
          value: result.value
        } : {
          issues: ctx.common.issues
        };
      } catch (err) {
        if (err?.message?.toLowerCase()?.includes("encountered")) {
          this["~standard"].async = true;
        }
        ctx.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({ data, path: [], parent: ctx }).then((result) => isValid(result) ? {
      value: result.value
    } : {
      issues: ctx.common.issues
    });
  }
  async parseAsync(data, params) {
    const result = await this.safeParseAsync(data, params);
    if (result.success)
      return result.data;
    throw result.error;
  }
  async safeParseAsync(data, params) {
    const ctx = {
      common: {
        issues: [],
        contextualErrorMap: params?.errorMap,
        async: true
      },
      path: params?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data,
      parsedType: getParsedType(data)
    };
    const maybeAsyncResult = this._parse({ data, path: ctx.path, parent: ctx });
    const result = await (isAsync(maybeAsyncResult) ? maybeAsyncResult : Promise.resolve(maybeAsyncResult));
    return handleResult(ctx, result);
  }
  refine(check, message4) {
    const getIssueProperties = (val) => {
      if (typeof message4 === "string" || typeof message4 === "undefined") {
        return { message: message4 };
      } else if (typeof message4 === "function") {
        return message4(val);
      } else {
        return message4;
      }
    };
    return this._refinement((val, ctx) => {
      const result = check(val);
      const setError = () => ctx.addIssue({
        code: ZodIssueCode.custom,
        ...getIssueProperties(val)
      });
      if (typeof Promise !== "undefined" && result instanceof Promise) {
        return result.then((data) => {
          if (!data) {
            setError();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!result) {
        setError();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(check, refinementData) {
    return this._refinement((val, ctx) => {
      if (!check(val)) {
        ctx.addIssue(typeof refinementData === "function" ? refinementData(val, ctx) : refinementData);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(refinement) {
    return new ZodEffects({
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "refinement", refinement }
    });
  }
  superRefine(refinement) {
    return this._refinement(refinement);
  }
  constructor(def) {
    this.spa = this.safeParseAsync;
    this._def = def;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (data) => this["~validate"](data)
    };
  }
  optional() {
    return ZodOptional.create(this, this._def);
  }
  nullable() {
    return ZodNullable.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ZodArray.create(this);
  }
  promise() {
    return ZodPromise.create(this, this._def);
  }
  or(option) {
    return ZodUnion.create([this, option], this._def);
  }
  and(incoming) {
    return ZodIntersection.create(this, incoming, this._def);
  }
  transform(transform) {
    return new ZodEffects({
      ...processCreateParams(this._def),
      schema: this,
      typeName: ZodFirstPartyTypeKind.ZodEffects,
      effect: { type: "transform", transform }
    });
  }
  default(def) {
    const defaultValueFunc = typeof def === "function" ? def : () => def;
    return new ZodDefault({
      ...processCreateParams(this._def),
      innerType: this,
      defaultValue: defaultValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodDefault
    });
  }
  brand() {
    return new ZodBranded({
      typeName: ZodFirstPartyTypeKind.ZodBranded,
      type: this,
      ...processCreateParams(this._def)
    });
  }
  catch(def) {
    const catchValueFunc = typeof def === "function" ? def : () => def;
    return new ZodCatch({
      ...processCreateParams(this._def),
      innerType: this,
      catchValue: catchValueFunc,
      typeName: ZodFirstPartyTypeKind.ZodCatch
    });
  }
  describe(description) {
    const This = this.constructor;
    return new This({
      ...this._def,
      description
    });
  }
  pipe(target) {
    return ZodPipeline.create(this, target);
  }
  readonly() {
    return ZodReadonly.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
};
var cuidRegex = /^c[^\s-]{8,}$/i;
var cuid2Regex = /^[0-9a-z]+$/;
var ulidRegex = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
var uuidRegex = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
var nanoidRegex = /^[a-z0-9_-]{21}$/i;
var jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
var durationRegex = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var emailRegex = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
var _emojiRegex = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
var emojiRegex;
var ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv4CidrRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
var ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
var ipv6CidrRegex = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64Regex = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
var base64urlRegex = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
var dateRegexSource = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`;
var dateRegex = new RegExp(`^${dateRegexSource}$`);
function timeRegexSource(args) {
  let secondsRegexSource = `[0-5]\\d`;
  if (args.precision) {
    secondsRegexSource = `${secondsRegexSource}\\.\\d{${args.precision}}`;
  } else if (args.precision == null) {
    secondsRegexSource = `${secondsRegexSource}(\\.\\d+)?`;
  }
  const secondsQuantifier = args.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${secondsRegexSource})${secondsQuantifier}`;
}
function timeRegex(args) {
  return new RegExp(`^${timeRegexSource(args)}$`);
}
function datetimeRegex(args) {
  let regex = `${dateRegexSource}T${timeRegexSource(args)}`;
  const opts = [];
  opts.push(args.local ? `Z?` : `Z`);
  if (args.offset)
    opts.push(`([+-]\\d{2}:?\\d{2})`);
  regex = `${regex}(${opts.join("|")})`;
  return new RegExp(`^${regex}$`);
}
function isValidIP(ip, version2) {
  if ((version2 === "v4" || !version2) && ipv4Regex.test(ip)) {
    return true;
  }
  if ((version2 === "v6" || !version2) && ipv6Regex.test(ip)) {
    return true;
  }
  return false;
}
function isValidJWT(jwt, alg) {
  if (!jwtRegex.test(jwt))
    return false;
  try {
    const [header] = jwt.split(".");
    if (!header)
      return false;
    const base64 = header.replace(/-/g, "+").replace(/_/g, "/").padEnd(header.length + (4 - header.length % 4) % 4, "=");
    const decoded = JSON.parse(atob(base64));
    if (typeof decoded !== "object" || decoded === null)
      return false;
    if ("typ" in decoded && decoded?.typ !== "JWT")
      return false;
    if (!decoded.alg)
      return false;
    if (alg && decoded.alg !== alg)
      return false;
    return true;
  } catch {
    return false;
  }
}
function isValidCidr(ip, version2) {
  if ((version2 === "v4" || !version2) && ipv4CidrRegex.test(ip)) {
    return true;
  }
  if ((version2 === "v6" || !version2) && ipv6CidrRegex.test(ip)) {
    return true;
  }
  return false;
}
var ZodString = class _ZodString extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = String(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.string) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.string,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.length < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.length > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "string",
            inclusive: true,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "length") {
        const tooBig = input.data.length > check.value;
        const tooSmall = input.data.length < check.value;
        if (tooBig || tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          if (tooBig) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_big,
              maximum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          } else if (tooSmall) {
            addIssueToContext(ctx, {
              code: ZodIssueCode.too_small,
              minimum: check.value,
              type: "string",
              inclusive: true,
              exact: true,
              message: check.message
            });
          }
          status.dirty();
        }
      } else if (check.kind === "email") {
        if (!emailRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "email",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "emoji") {
        if (!emojiRegex) {
          emojiRegex = new RegExp(_emojiRegex, "u");
        }
        if (!emojiRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "emoji",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "uuid") {
        if (!uuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "uuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "nanoid") {
        if (!nanoidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "nanoid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid") {
        if (!cuidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cuid2") {
        if (!cuid2Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cuid2",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ulid") {
        if (!ulidRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ulid",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "url") {
        try {
          new URL(input.data);
        } catch {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "regex") {
        check.regex.lastIndex = 0;
        const testResult = check.regex.test(input.data);
        if (!testResult) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "regex",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "trim") {
        input.data = input.data.trim();
      } else if (check.kind === "includes") {
        if (!input.data.includes(check.value, check.position)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { includes: check.value, position: check.position },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "toLowerCase") {
        input.data = input.data.toLowerCase();
      } else if (check.kind === "toUpperCase") {
        input.data = input.data.toUpperCase();
      } else if (check.kind === "startsWith") {
        if (!input.data.startsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { startsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "endsWith") {
        if (!input.data.endsWith(check.value)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: { endsWith: check.value },
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "datetime") {
        const regex = datetimeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "datetime",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "date") {
        const regex = dateRegex;
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "date",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "time") {
        const regex = timeRegex(check);
        if (!regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_string,
            validation: "time",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "duration") {
        if (!durationRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "duration",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "ip") {
        if (!isValidIP(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "ip",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "jwt") {
        if (!isValidJWT(input.data, check.alg)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "jwt",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "cidr") {
        if (!isValidCidr(input.data, check.version)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "cidr",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64") {
        if (!base64Regex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "base64url") {
        if (!base64urlRegex.test(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            validation: "base64url",
            code: ZodIssueCode.invalid_string,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _regex(regex, validation, message4) {
    return this.refinement((data) => regex.test(data), {
      validation,
      code: ZodIssueCode.invalid_string,
      ...errorUtil.errToObj(message4)
    });
  }
  _addCheck(check) {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  email(message4) {
    return this._addCheck({ kind: "email", ...errorUtil.errToObj(message4) });
  }
  url(message4) {
    return this._addCheck({ kind: "url", ...errorUtil.errToObj(message4) });
  }
  emoji(message4) {
    return this._addCheck({ kind: "emoji", ...errorUtil.errToObj(message4) });
  }
  uuid(message4) {
    return this._addCheck({ kind: "uuid", ...errorUtil.errToObj(message4) });
  }
  nanoid(message4) {
    return this._addCheck({ kind: "nanoid", ...errorUtil.errToObj(message4) });
  }
  cuid(message4) {
    return this._addCheck({ kind: "cuid", ...errorUtil.errToObj(message4) });
  }
  cuid2(message4) {
    return this._addCheck({ kind: "cuid2", ...errorUtil.errToObj(message4) });
  }
  ulid(message4) {
    return this._addCheck({ kind: "ulid", ...errorUtil.errToObj(message4) });
  }
  base64(message4) {
    return this._addCheck({ kind: "base64", ...errorUtil.errToObj(message4) });
  }
  base64url(message4) {
    return this._addCheck({
      kind: "base64url",
      ...errorUtil.errToObj(message4)
    });
  }
  jwt(options) {
    return this._addCheck({ kind: "jwt", ...errorUtil.errToObj(options) });
  }
  ip(options) {
    return this._addCheck({ kind: "ip", ...errorUtil.errToObj(options) });
  }
  cidr(options) {
    return this._addCheck({ kind: "cidr", ...errorUtil.errToObj(options) });
  }
  datetime(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "datetime",
        precision: null,
        offset: false,
        local: false,
        message: options
      });
    }
    return this._addCheck({
      kind: "datetime",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      offset: options?.offset ?? false,
      local: options?.local ?? false,
      ...errorUtil.errToObj(options?.message)
    });
  }
  date(message4) {
    return this._addCheck({ kind: "date", message: message4 });
  }
  time(options) {
    if (typeof options === "string") {
      return this._addCheck({
        kind: "time",
        precision: null,
        message: options
      });
    }
    return this._addCheck({
      kind: "time",
      precision: typeof options?.precision === "undefined" ? null : options?.precision,
      ...errorUtil.errToObj(options?.message)
    });
  }
  duration(message4) {
    return this._addCheck({ kind: "duration", ...errorUtil.errToObj(message4) });
  }
  regex(regex, message4) {
    return this._addCheck({
      kind: "regex",
      regex,
      ...errorUtil.errToObj(message4)
    });
  }
  includes(value, options) {
    return this._addCheck({
      kind: "includes",
      value,
      position: options?.position,
      ...errorUtil.errToObj(options?.message)
    });
  }
  startsWith(value, message4) {
    return this._addCheck({
      kind: "startsWith",
      value,
      ...errorUtil.errToObj(message4)
    });
  }
  endsWith(value, message4) {
    return this._addCheck({
      kind: "endsWith",
      value,
      ...errorUtil.errToObj(message4)
    });
  }
  min(minLength, message4) {
    return this._addCheck({
      kind: "min",
      value: minLength,
      ...errorUtil.errToObj(message4)
    });
  }
  max(maxLength, message4) {
    return this._addCheck({
      kind: "max",
      value: maxLength,
      ...errorUtil.errToObj(message4)
    });
  }
  length(len, message4) {
    return this._addCheck({
      kind: "length",
      value: len,
      ...errorUtil.errToObj(message4)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(message4) {
    return this.min(1, errorUtil.errToObj(message4));
  }
  trim() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new _ZodString({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((ch) => ch.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((ch) => ch.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((ch) => ch.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((ch) => ch.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((ch) => ch.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((ch) => ch.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((ch) => ch.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((ch) => ch.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((ch) => ch.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((ch) => ch.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((ch) => ch.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((ch) => ch.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((ch) => ch.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((ch) => ch.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((ch) => ch.kind === "base64url");
  }
  get minLength() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxLength() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodString.create = (params) => {
  return new ZodString({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodString,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
function floatSafeRemainder(val, step) {
  const valDecCount = (val.toString().split(".")[1] || "").length;
  const stepDecCount = (step.toString().split(".")[1] || "").length;
  const decCount = valDecCount > stepDecCount ? valDecCount : stepDecCount;
  const valInt = Number.parseInt(val.toFixed(decCount).replace(".", ""));
  const stepInt = Number.parseInt(step.toFixed(decCount).replace(".", ""));
  return valInt % stepInt / 10 ** decCount;
}
var ZodNumber = class _ZodNumber extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
    this.step = this.multipleOf;
  }
  _parse(input) {
    if (this._def.coerce) {
      input.data = Number(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.number) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.number,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "int") {
        if (!util.isInteger(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.invalid_type,
            expected: "integer",
            received: "float",
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            minimum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            maximum: check.value,
            type: "number",
            inclusive: check.inclusive,
            exact: false,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (floatSafeRemainder(input.data, check.value) !== 0) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "finite") {
        if (!Number.isFinite(input.data)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_finite,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  gte(value, message4) {
    return this.setLimit("min", value, true, errorUtil.toString(message4));
  }
  gt(value, message4) {
    return this.setLimit("min", value, false, errorUtil.toString(message4));
  }
  lte(value, message4) {
    return this.setLimit("max", value, true, errorUtil.toString(message4));
  }
  lt(value, message4) {
    return this.setLimit("max", value, false, errorUtil.toString(message4));
  }
  setLimit(kind, value, inclusive, message4) {
    return new _ZodNumber({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message4)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodNumber({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  int(message4) {
    return this._addCheck({
      kind: "int",
      message: errorUtil.toString(message4)
    });
  }
  positive(message4) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message4)
    });
  }
  negative(message4) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: false,
      message: errorUtil.toString(message4)
    });
  }
  nonpositive(message4) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message4)
    });
  }
  nonnegative(message4) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: true,
      message: errorUtil.toString(message4)
    });
  }
  multipleOf(value, message4) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message4)
    });
  }
  finite(message4) {
    return this._addCheck({
      kind: "finite",
      message: errorUtil.toString(message4)
    });
  }
  safe(message4) {
    return this._addCheck({
      kind: "min",
      inclusive: true,
      value: Number.MIN_SAFE_INTEGER,
      message: errorUtil.toString(message4)
    })._addCheck({
      kind: "max",
      inclusive: true,
      value: Number.MAX_SAFE_INTEGER,
      message: errorUtil.toString(message4)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
  get isInt() {
    return !!this._def.checks.find((ch) => ch.kind === "int" || ch.kind === "multipleOf" && util.isInteger(ch.value));
  }
  get isFinite() {
    let max = null;
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "finite" || ch.kind === "int" || ch.kind === "multipleOf") {
        return true;
      } else if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      } else if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return Number.isFinite(min) && Number.isFinite(max);
  }
};
ZodNumber.create = (params) => {
  return new ZodNumber({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodNumber,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodBigInt = class _ZodBigInt extends ZodType {
  constructor() {
    super(...arguments);
    this.min = this.gte;
    this.max = this.lte;
  }
  _parse(input) {
    if (this._def.coerce) {
      try {
        input.data = BigInt(input.data);
      } catch {
        return this._getInvalidInput(input);
      }
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.bigint) {
      return this._getInvalidInput(input);
    }
    let ctx = void 0;
    const status = new ParseStatus();
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        const tooSmall = check.inclusive ? input.data < check.value : input.data <= check.value;
        if (tooSmall) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            type: "bigint",
            minimum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        const tooBig = check.inclusive ? input.data > check.value : input.data >= check.value;
        if (tooBig) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            type: "bigint",
            maximum: check.value,
            inclusive: check.inclusive,
            message: check.message
          });
          status.dirty();
        }
      } else if (check.kind === "multipleOf") {
        if (input.data % check.value !== BigInt(0)) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.not_multiple_of,
            multipleOf: check.value,
            message: check.message
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return { status: status.value, value: input.data };
  }
  _getInvalidInput(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.bigint,
      received: ctx.parsedType
    });
    return INVALID;
  }
  gte(value, message4) {
    return this.setLimit("min", value, true, errorUtil.toString(message4));
  }
  gt(value, message4) {
    return this.setLimit("min", value, false, errorUtil.toString(message4));
  }
  lte(value, message4) {
    return this.setLimit("max", value, true, errorUtil.toString(message4));
  }
  lt(value, message4) {
    return this.setLimit("max", value, false, errorUtil.toString(message4));
  }
  setLimit(kind, value, inclusive, message4) {
    return new _ZodBigInt({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind,
          value,
          inclusive,
          message: errorUtil.toString(message4)
        }
      ]
    });
  }
  _addCheck(check) {
    return new _ZodBigInt({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  positive(message4) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message4)
    });
  }
  negative(message4) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: false,
      message: errorUtil.toString(message4)
    });
  }
  nonpositive(message4) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message4)
    });
  }
  nonnegative(message4) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: true,
      message: errorUtil.toString(message4)
    });
  }
  multipleOf(value, message4) {
    return this._addCheck({
      kind: "multipleOf",
      value,
      message: errorUtil.toString(message4)
    });
  }
  get minValue() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min;
  }
  get maxValue() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max;
  }
};
ZodBigInt.create = (params) => {
  return new ZodBigInt({
    checks: [],
    typeName: ZodFirstPartyTypeKind.ZodBigInt,
    coerce: params?.coerce ?? false,
    ...processCreateParams(params)
  });
};
var ZodBoolean = class extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = Boolean(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.boolean) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.boolean,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodBoolean.create = (params) => {
  return new ZodBoolean({
    typeName: ZodFirstPartyTypeKind.ZodBoolean,
    coerce: params?.coerce || false,
    ...processCreateParams(params)
  });
};
var ZodDate = class _ZodDate extends ZodType {
  _parse(input) {
    if (this._def.coerce) {
      input.data = new Date(input.data);
    }
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.date) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.date,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    if (Number.isNaN(input.data.getTime())) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_date
      });
      return INVALID;
    }
    const status = new ParseStatus();
    let ctx = void 0;
    for (const check of this._def.checks) {
      if (check.kind === "min") {
        if (input.data.getTime() < check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_small,
            message: check.message,
            inclusive: true,
            exact: false,
            minimum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else if (check.kind === "max") {
        if (input.data.getTime() > check.value) {
          ctx = this._getOrReturnCtx(input, ctx);
          addIssueToContext(ctx, {
            code: ZodIssueCode.too_big,
            message: check.message,
            inclusive: true,
            exact: false,
            maximum: check.value,
            type: "date"
          });
          status.dirty();
        }
      } else {
        util.assertNever(check);
      }
    }
    return {
      status: status.value,
      value: new Date(input.data.getTime())
    };
  }
  _addCheck(check) {
    return new _ZodDate({
      ...this._def,
      checks: [...this._def.checks, check]
    });
  }
  min(minDate, message4) {
    return this._addCheck({
      kind: "min",
      value: minDate.getTime(),
      message: errorUtil.toString(message4)
    });
  }
  max(maxDate, message4) {
    return this._addCheck({
      kind: "max",
      value: maxDate.getTime(),
      message: errorUtil.toString(message4)
    });
  }
  get minDate() {
    let min = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "min") {
        if (min === null || ch.value > min)
          min = ch.value;
      }
    }
    return min != null ? new Date(min) : null;
  }
  get maxDate() {
    let max = null;
    for (const ch of this._def.checks) {
      if (ch.kind === "max") {
        if (max === null || ch.value < max)
          max = ch.value;
      }
    }
    return max != null ? new Date(max) : null;
  }
};
ZodDate.create = (params) => {
  return new ZodDate({
    checks: [],
    coerce: params?.coerce || false,
    typeName: ZodFirstPartyTypeKind.ZodDate,
    ...processCreateParams(params)
  });
};
var ZodSymbol = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.symbol) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.symbol,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodSymbol.create = (params) => {
  return new ZodSymbol({
    typeName: ZodFirstPartyTypeKind.ZodSymbol,
    ...processCreateParams(params)
  });
};
var ZodUndefined = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.undefined,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodUndefined.create = (params) => {
  return new ZodUndefined({
    typeName: ZodFirstPartyTypeKind.ZodUndefined,
    ...processCreateParams(params)
  });
};
var ZodNull = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.null) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.null,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodNull.create = (params) => {
  return new ZodNull({
    typeName: ZodFirstPartyTypeKind.ZodNull,
    ...processCreateParams(params)
  });
};
var ZodAny = class extends ZodType {
  constructor() {
    super(...arguments);
    this._any = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodAny.create = (params) => {
  return new ZodAny({
    typeName: ZodFirstPartyTypeKind.ZodAny,
    ...processCreateParams(params)
  });
};
var ZodUnknown = class extends ZodType {
  constructor() {
    super(...arguments);
    this._unknown = true;
  }
  _parse(input) {
    return OK(input.data);
  }
};
ZodUnknown.create = (params) => {
  return new ZodUnknown({
    typeName: ZodFirstPartyTypeKind.ZodUnknown,
    ...processCreateParams(params)
  });
};
var ZodNever = class extends ZodType {
  _parse(input) {
    const ctx = this._getOrReturnCtx(input);
    addIssueToContext(ctx, {
      code: ZodIssueCode.invalid_type,
      expected: ZodParsedType.never,
      received: ctx.parsedType
    });
    return INVALID;
  }
};
ZodNever.create = (params) => {
  return new ZodNever({
    typeName: ZodFirstPartyTypeKind.ZodNever,
    ...processCreateParams(params)
  });
};
var ZodVoid = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.undefined) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.void,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return OK(input.data);
  }
};
ZodVoid.create = (params) => {
  return new ZodVoid({
    typeName: ZodFirstPartyTypeKind.ZodVoid,
    ...processCreateParams(params)
  });
};
var ZodArray = class _ZodArray extends ZodType {
  _parse(input) {
    const { ctx, status } = this._processInputParams(input);
    const def = this._def;
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (def.exactLength !== null) {
      const tooBig = ctx.data.length > def.exactLength.value;
      const tooSmall = ctx.data.length < def.exactLength.value;
      if (tooBig || tooSmall) {
        addIssueToContext(ctx, {
          code: tooBig ? ZodIssueCode.too_big : ZodIssueCode.too_small,
          minimum: tooSmall ? def.exactLength.value : void 0,
          maximum: tooBig ? def.exactLength.value : void 0,
          type: "array",
          inclusive: true,
          exact: true,
          message: def.exactLength.message
        });
        status.dirty();
      }
    }
    if (def.minLength !== null) {
      if (ctx.data.length < def.minLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.minLength.message
        });
        status.dirty();
      }
    }
    if (def.maxLength !== null) {
      if (ctx.data.length > def.maxLength.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxLength.value,
          type: "array",
          inclusive: true,
          exact: false,
          message: def.maxLength.message
        });
        status.dirty();
      }
    }
    if (ctx.common.async) {
      return Promise.all([...ctx.data].map((item, i) => {
        return def.type._parseAsync(new ParseInputLazyPath(ctx, item, ctx.path, i));
      })).then((result2) => {
        return ParseStatus.mergeArray(status, result2);
      });
    }
    const result = [...ctx.data].map((item, i) => {
      return def.type._parseSync(new ParseInputLazyPath(ctx, item, ctx.path, i));
    });
    return ParseStatus.mergeArray(status, result);
  }
  get element() {
    return this._def.type;
  }
  min(minLength, message4) {
    return new _ZodArray({
      ...this._def,
      minLength: { value: minLength, message: errorUtil.toString(message4) }
    });
  }
  max(maxLength, message4) {
    return new _ZodArray({
      ...this._def,
      maxLength: { value: maxLength, message: errorUtil.toString(message4) }
    });
  }
  length(len, message4) {
    return new _ZodArray({
      ...this._def,
      exactLength: { value: len, message: errorUtil.toString(message4) }
    });
  }
  nonempty(message4) {
    return this.min(1, message4);
  }
};
ZodArray.create = (schema, params) => {
  return new ZodArray({
    type: schema,
    minLength: null,
    maxLength: null,
    exactLength: null,
    typeName: ZodFirstPartyTypeKind.ZodArray,
    ...processCreateParams(params)
  });
};
function deepPartialify(schema) {
  if (schema instanceof ZodObject) {
    const newShape = {};
    for (const key in schema.shape) {
      const fieldSchema = schema.shape[key];
      newShape[key] = ZodOptional.create(deepPartialify(fieldSchema));
    }
    return new ZodObject({
      ...schema._def,
      shape: () => newShape
    });
  } else if (schema instanceof ZodArray) {
    return new ZodArray({
      ...schema._def,
      type: deepPartialify(schema.element)
    });
  } else if (schema instanceof ZodOptional) {
    return ZodOptional.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodNullable) {
    return ZodNullable.create(deepPartialify(schema.unwrap()));
  } else if (schema instanceof ZodTuple) {
    return ZodTuple.create(schema.items.map((item) => deepPartialify(item)));
  } else {
    return schema;
  }
}
var ZodObject = class _ZodObject extends ZodType {
  constructor() {
    super(...arguments);
    this._cached = null;
    this.nonstrict = this.passthrough;
    this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const shape = this._def.shape();
    const keys = util.objectKeys(shape);
    this._cached = { shape, keys };
    return this._cached;
  }
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.object) {
      const ctx2 = this._getOrReturnCtx(input);
      addIssueToContext(ctx2, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx2.parsedType
      });
      return INVALID;
    }
    const { status, ctx } = this._processInputParams(input);
    const { shape, keys: shapeKeys } = this._getCached();
    const extraKeys = [];
    if (!(this._def.catchall instanceof ZodNever && this._def.unknownKeys === "strip")) {
      for (const key in ctx.data) {
        if (!shapeKeys.includes(key)) {
          extraKeys.push(key);
        }
      }
    }
    const pairs = [];
    for (const key of shapeKeys) {
      const keyValidator = shape[key];
      const value = ctx.data[key];
      pairs.push({
        key: { status: "valid", value: key },
        value: keyValidator._parse(new ParseInputLazyPath(ctx, value, ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (this._def.catchall instanceof ZodNever) {
      const unknownKeys = this._def.unknownKeys;
      if (unknownKeys === "passthrough") {
        for (const key of extraKeys) {
          pairs.push({
            key: { status: "valid", value: key },
            value: { status: "valid", value: ctx.data[key] }
          });
        }
      } else if (unknownKeys === "strict") {
        if (extraKeys.length > 0) {
          addIssueToContext(ctx, {
            code: ZodIssueCode.unrecognized_keys,
            keys: extraKeys
          });
          status.dirty();
        }
      } else if (unknownKeys === "strip") {
      } else {
        throw new Error(`Internal ZodObject error: invalid unknownKeys value.`);
      }
    } else {
      const catchall = this._def.catchall;
      for (const key of extraKeys) {
        const value = ctx.data[key];
        pairs.push({
          key: { status: "valid", value: key },
          value: catchall._parse(
            new ParseInputLazyPath(ctx, value, ctx.path, key)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: key in ctx.data
        });
      }
    }
    if (ctx.common.async) {
      return Promise.resolve().then(async () => {
        const syncPairs = [];
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          syncPairs.push({
            key,
            value,
            alwaysSet: pair.alwaysSet
          });
        }
        return syncPairs;
      }).then((syncPairs) => {
        return ParseStatus.mergeObjectSync(status, syncPairs);
      });
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get shape() {
    return this._def.shape();
  }
  strict(message4) {
    errorUtil.errToObj;
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strict",
      ...message4 !== void 0 ? {
        errorMap: (issue, ctx) => {
          const defaultError = this._def.errorMap?.(issue, ctx).message ?? ctx.defaultError;
          if (issue.code === "unrecognized_keys")
            return {
              message: errorUtil.errToObj(message4).message ?? defaultError
            };
          return {
            message: defaultError
          };
        }
      } : {}
    });
  }
  strip() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new _ZodObject({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(augmentation) {
    return new _ZodObject({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...augmentation
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(merging) {
    const merged = new _ZodObject({
      unknownKeys: merging._def.unknownKeys,
      catchall: merging._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...merging._def.shape()
      }),
      typeName: ZodFirstPartyTypeKind.ZodObject
    });
    return merged;
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(key, schema) {
    return this.augment({ [key]: schema });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(index) {
    return new _ZodObject({
      ...this._def,
      catchall: index
    });
  }
  pick(mask) {
    const shape = {};
    for (const key of util.objectKeys(mask)) {
      if (mask[key] && this.shape[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  omit(mask) {
    const shape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (!mask[key]) {
        shape[key] = this.shape[key];
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => shape
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return deepPartialify(this);
  }
  partial(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      const fieldSchema = this.shape[key];
      if (mask && !mask[key]) {
        newShape[key] = fieldSchema;
      } else {
        newShape[key] = fieldSchema.optional();
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  required(mask) {
    const newShape = {};
    for (const key of util.objectKeys(this.shape)) {
      if (mask && !mask[key]) {
        newShape[key] = this.shape[key];
      } else {
        const fieldSchema = this.shape[key];
        let newField = fieldSchema;
        while (newField instanceof ZodOptional) {
          newField = newField._def.innerType;
        }
        newShape[key] = newField;
      }
    }
    return new _ZodObject({
      ...this._def,
      shape: () => newShape
    });
  }
  keyof() {
    return createZodEnum(util.objectKeys(this.shape));
  }
};
ZodObject.create = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.strictCreate = (shape, params) => {
  return new ZodObject({
    shape: () => shape,
    unknownKeys: "strict",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
ZodObject.lazycreate = (shape, params) => {
  return new ZodObject({
    shape,
    unknownKeys: "strip",
    catchall: ZodNever.create(),
    typeName: ZodFirstPartyTypeKind.ZodObject,
    ...processCreateParams(params)
  });
};
var ZodUnion = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const options = this._def.options;
    function handleResults(results) {
      for (const result of results) {
        if (result.result.status === "valid") {
          return result.result;
        }
      }
      for (const result of results) {
        if (result.result.status === "dirty") {
          ctx.common.issues.push(...result.ctx.common.issues);
          return result.result;
        }
      }
      const unionErrors = results.map((result) => new ZodError(result.ctx.common.issues));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return Promise.all(options.map(async (option) => {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await option._parseAsync({
            data: ctx.data,
            path: ctx.path,
            parent: childCtx
          }),
          ctx: childCtx
        };
      })).then(handleResults);
    } else {
      let dirty = void 0;
      const issues = [];
      for (const option of options) {
        const childCtx = {
          ...ctx,
          common: {
            ...ctx.common,
            issues: []
          },
          parent: null
        };
        const result = option._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: childCtx
        });
        if (result.status === "valid") {
          return result;
        } else if (result.status === "dirty" && !dirty) {
          dirty = { result, ctx: childCtx };
        }
        if (childCtx.common.issues.length) {
          issues.push(childCtx.common.issues);
        }
      }
      if (dirty) {
        ctx.common.issues.push(...dirty.ctx.common.issues);
        return dirty.result;
      }
      const unionErrors = issues.map((issues2) => new ZodError(issues2));
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union,
        unionErrors
      });
      return INVALID;
    }
  }
  get options() {
    return this._def.options;
  }
};
ZodUnion.create = (types, params) => {
  return new ZodUnion({
    options: types,
    typeName: ZodFirstPartyTypeKind.ZodUnion,
    ...processCreateParams(params)
  });
};
var getDiscriminator = (type) => {
  if (type instanceof ZodLazy) {
    return getDiscriminator(type.schema);
  } else if (type instanceof ZodEffects) {
    return getDiscriminator(type.innerType());
  } else if (type instanceof ZodLiteral) {
    return [type.value];
  } else if (type instanceof ZodEnum) {
    return type.options;
  } else if (type instanceof ZodNativeEnum) {
    return util.objectValues(type.enum);
  } else if (type instanceof ZodDefault) {
    return getDiscriminator(type._def.innerType);
  } else if (type instanceof ZodUndefined) {
    return [void 0];
  } else if (type instanceof ZodNull) {
    return [null];
  } else if (type instanceof ZodOptional) {
    return [void 0, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodNullable) {
    return [null, ...getDiscriminator(type.unwrap())];
  } else if (type instanceof ZodBranded) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodReadonly) {
    return getDiscriminator(type.unwrap());
  } else if (type instanceof ZodCatch) {
    return getDiscriminator(type._def.innerType);
  } else {
    return [];
  }
};
var ZodDiscriminatedUnion = class _ZodDiscriminatedUnion extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const discriminator = this.discriminator;
    const discriminatorValue = ctx.data[discriminator];
    const option = this.optionsMap.get(discriminatorValue);
    if (!option) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_union_discriminator,
        options: Array.from(this.optionsMap.keys()),
        path: [discriminator]
      });
      return INVALID;
    }
    if (ctx.common.async) {
      return option._parseAsync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    } else {
      return option._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
    }
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(discriminator, options, params) {
    const optionsMap = /* @__PURE__ */ new Map();
    for (const type of options) {
      const discriminatorValues = getDiscriminator(type.shape[discriminator]);
      if (!discriminatorValues.length) {
        throw new Error(`A discriminator value for key \`${discriminator}\` could not be extracted from all schema options`);
      }
      for (const value of discriminatorValues) {
        if (optionsMap.has(value)) {
          throw new Error(`Discriminator property ${String(discriminator)} has duplicate value ${String(value)}`);
        }
        optionsMap.set(value, type);
      }
    }
    return new _ZodDiscriminatedUnion({
      typeName: ZodFirstPartyTypeKind.ZodDiscriminatedUnion,
      discriminator,
      options,
      optionsMap,
      ...processCreateParams(params)
    });
  }
};
function mergeValues(a, b) {
  const aType = getParsedType(a);
  const bType = getParsedType(b);
  if (a === b) {
    return { valid: true, data: a };
  } else if (aType === ZodParsedType.object && bType === ZodParsedType.object) {
    const bKeys = util.objectKeys(b);
    const sharedKeys = util.objectKeys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  } else if (aType === ZodParsedType.array && bType === ZodParsedType.array) {
    if (a.length !== b.length) {
      return { valid: false };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return { valid: false };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  } else if (aType === ZodParsedType.date && bType === ZodParsedType.date && +a === +b) {
    return { valid: true, data: a };
  } else {
    return { valid: false };
  }
}
var ZodIntersection = class extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const handleParsed = (parsedLeft, parsedRight) => {
      if (isAborted(parsedLeft) || isAborted(parsedRight)) {
        return INVALID;
      }
      const merged = mergeValues(parsedLeft.value, parsedRight.value);
      if (!merged.valid) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.invalid_intersection_types
        });
        return INVALID;
      }
      if (isDirty(parsedLeft) || isDirty(parsedRight)) {
        status.dirty();
      }
      return { status: status.value, value: merged.data };
    };
    if (ctx.common.async) {
      return Promise.all([
        this._def.left._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        }),
        this._def.right._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        })
      ]).then(([left, right]) => handleParsed(left, right));
    } else {
      return handleParsed(this._def.left._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }), this._def.right._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      }));
    }
  }
};
ZodIntersection.create = (left, right, params) => {
  return new ZodIntersection({
    left,
    right,
    typeName: ZodFirstPartyTypeKind.ZodIntersection,
    ...processCreateParams(params)
  });
};
var ZodTuple = class _ZodTuple extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.array) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.array,
        received: ctx.parsedType
      });
      return INVALID;
    }
    if (ctx.data.length < this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_small,
        minimum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      return INVALID;
    }
    const rest = this._def.rest;
    if (!rest && ctx.data.length > this._def.items.length) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.too_big,
        maximum: this._def.items.length,
        inclusive: true,
        exact: false,
        type: "array"
      });
      status.dirty();
    }
    const items = [...ctx.data].map((item, itemIndex) => {
      const schema = this._def.items[itemIndex] || this._def.rest;
      if (!schema)
        return null;
      return schema._parse(new ParseInputLazyPath(ctx, item, ctx.path, itemIndex));
    }).filter((x) => !!x);
    if (ctx.common.async) {
      return Promise.all(items).then((results) => {
        return ParseStatus.mergeArray(status, results);
      });
    } else {
      return ParseStatus.mergeArray(status, items);
    }
  }
  get items() {
    return this._def.items;
  }
  rest(rest) {
    return new _ZodTuple({
      ...this._def,
      rest
    });
  }
};
ZodTuple.create = (schemas, params) => {
  if (!Array.isArray(schemas)) {
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  }
  return new ZodTuple({
    items: schemas,
    typeName: ZodFirstPartyTypeKind.ZodTuple,
    rest: null,
    ...processCreateParams(params)
  });
};
var ZodRecord = class _ZodRecord extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.object) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.object,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const pairs = [];
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    for (const key in ctx.data) {
      pairs.push({
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, key)),
        value: valueType._parse(new ParseInputLazyPath(ctx, ctx.data[key], ctx.path, key)),
        alwaysSet: key in ctx.data
      });
    }
    if (ctx.common.async) {
      return ParseStatus.mergeObjectAsync(status, pairs);
    } else {
      return ParseStatus.mergeObjectSync(status, pairs);
    }
  }
  get element() {
    return this._def.valueType;
  }
  static create(first, second, third) {
    if (second instanceof ZodType) {
      return new _ZodRecord({
        keyType: first,
        valueType: second,
        typeName: ZodFirstPartyTypeKind.ZodRecord,
        ...processCreateParams(third)
      });
    }
    return new _ZodRecord({
      keyType: ZodString.create(),
      valueType: first,
      typeName: ZodFirstPartyTypeKind.ZodRecord,
      ...processCreateParams(second)
    });
  }
};
var ZodMap = class extends ZodType {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.map) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.map,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const keyType = this._def.keyType;
    const valueType = this._def.valueType;
    const pairs = [...ctx.data.entries()].map(([key, value], index) => {
      return {
        key: keyType._parse(new ParseInputLazyPath(ctx, key, ctx.path, [index, "key"])),
        value: valueType._parse(new ParseInputLazyPath(ctx, value, ctx.path, [index, "value"]))
      };
    });
    if (ctx.common.async) {
      const finalMap = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const pair of pairs) {
          const key = await pair.key;
          const value = await pair.value;
          if (key.status === "aborted" || value.status === "aborted") {
            return INVALID;
          }
          if (key.status === "dirty" || value.status === "dirty") {
            status.dirty();
          }
          finalMap.set(key.value, value.value);
        }
        return { status: status.value, value: finalMap };
      });
    } else {
      const finalMap = /* @__PURE__ */ new Map();
      for (const pair of pairs) {
        const key = pair.key;
        const value = pair.value;
        if (key.status === "aborted" || value.status === "aborted") {
          return INVALID;
        }
        if (key.status === "dirty" || value.status === "dirty") {
          status.dirty();
        }
        finalMap.set(key.value, value.value);
      }
      return { status: status.value, value: finalMap };
    }
  }
};
ZodMap.create = (keyType, valueType, params) => {
  return new ZodMap({
    valueType,
    keyType,
    typeName: ZodFirstPartyTypeKind.ZodMap,
    ...processCreateParams(params)
  });
};
var ZodSet = class _ZodSet extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.set) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.set,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const def = this._def;
    if (def.minSize !== null) {
      if (ctx.data.size < def.minSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_small,
          minimum: def.minSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.minSize.message
        });
        status.dirty();
      }
    }
    if (def.maxSize !== null) {
      if (ctx.data.size > def.maxSize.value) {
        addIssueToContext(ctx, {
          code: ZodIssueCode.too_big,
          maximum: def.maxSize.value,
          type: "set",
          inclusive: true,
          exact: false,
          message: def.maxSize.message
        });
        status.dirty();
      }
    }
    const valueType = this._def.valueType;
    function finalizeSet(elements2) {
      const parsedSet = /* @__PURE__ */ new Set();
      for (const element of elements2) {
        if (element.status === "aborted")
          return INVALID;
        if (element.status === "dirty")
          status.dirty();
        parsedSet.add(element.value);
      }
      return { status: status.value, value: parsedSet };
    }
    const elements = [...ctx.data.values()].map((item, i) => valueType._parse(new ParseInputLazyPath(ctx, item, ctx.path, i)));
    if (ctx.common.async) {
      return Promise.all(elements).then((elements2) => finalizeSet(elements2));
    } else {
      return finalizeSet(elements);
    }
  }
  min(minSize, message4) {
    return new _ZodSet({
      ...this._def,
      minSize: { value: minSize, message: errorUtil.toString(message4) }
    });
  }
  max(maxSize, message4) {
    return new _ZodSet({
      ...this._def,
      maxSize: { value: maxSize, message: errorUtil.toString(message4) }
    });
  }
  size(size, message4) {
    return this.min(size, message4).max(size, message4);
  }
  nonempty(message4) {
    return this.min(1, message4);
  }
};
ZodSet.create = (valueType, params) => {
  return new ZodSet({
    valueType,
    minSize: null,
    maxSize: null,
    typeName: ZodFirstPartyTypeKind.ZodSet,
    ...processCreateParams(params)
  });
};
var ZodFunction = class _ZodFunction extends ZodType {
  constructor() {
    super(...arguments);
    this.validate = this.implement;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.function) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.function,
        received: ctx.parsedType
      });
      return INVALID;
    }
    function makeArgsIssue(args, error) {
      return makeIssue({
        data: args,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_arguments,
          argumentsError: error
        }
      });
    }
    function makeReturnsIssue(returns, error) {
      return makeIssue({
        data: returns,
        path: ctx.path,
        errorMaps: [ctx.common.contextualErrorMap, ctx.schemaErrorMap, getErrorMap(), en_default].filter((x) => !!x),
        issueData: {
          code: ZodIssueCode.invalid_return_type,
          returnTypeError: error
        }
      });
    }
    const params = { errorMap: ctx.common.contextualErrorMap };
    const fn = ctx.data;
    if (this._def.returns instanceof ZodPromise) {
      const me = this;
      return OK(async function(...args) {
        const error = new ZodError([]);
        const parsedArgs = await me._def.args.parseAsync(args, params).catch((e) => {
          error.addIssue(makeArgsIssue(args, e));
          throw error;
        });
        const result = await Reflect.apply(fn, this, parsedArgs);
        const parsedReturns = await me._def.returns._def.type.parseAsync(result, params).catch((e) => {
          error.addIssue(makeReturnsIssue(result, e));
          throw error;
        });
        return parsedReturns;
      });
    } else {
      const me = this;
      return OK(function(...args) {
        const parsedArgs = me._def.args.safeParse(args, params);
        if (!parsedArgs.success) {
          throw new ZodError([makeArgsIssue(args, parsedArgs.error)]);
        }
        const result = Reflect.apply(fn, this, parsedArgs.data);
        const parsedReturns = me._def.returns.safeParse(result, params);
        if (!parsedReturns.success) {
          throw new ZodError([makeReturnsIssue(result, parsedReturns.error)]);
        }
        return parsedReturns.data;
      });
    }
  }
  parameters() {
    return this._def.args;
  }
  returnType() {
    return this._def.returns;
  }
  args(...items) {
    return new _ZodFunction({
      ...this._def,
      args: ZodTuple.create(items).rest(ZodUnknown.create())
    });
  }
  returns(returnType) {
    return new _ZodFunction({
      ...this._def,
      returns: returnType
    });
  }
  implement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  strictImplement(func) {
    const validatedFunc = this.parse(func);
    return validatedFunc;
  }
  static create(args, returns, params) {
    return new _ZodFunction({
      args: args ? args : ZodTuple.create([]).rest(ZodUnknown.create()),
      returns: returns || ZodUnknown.create(),
      typeName: ZodFirstPartyTypeKind.ZodFunction,
      ...processCreateParams(params)
    });
  }
};
var ZodLazy = class extends ZodType {
  get schema() {
    return this._def.getter();
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const lazySchema = this._def.getter();
    return lazySchema._parse({ data: ctx.data, path: ctx.path, parent: ctx });
  }
};
ZodLazy.create = (getter, params) => {
  return new ZodLazy({
    getter,
    typeName: ZodFirstPartyTypeKind.ZodLazy,
    ...processCreateParams(params)
  });
};
var ZodLiteral = class extends ZodType {
  _parse(input) {
    if (input.data !== this._def.value) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_literal,
        expected: this._def.value
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
  get value() {
    return this._def.value;
  }
};
ZodLiteral.create = (value, params) => {
  return new ZodLiteral({
    value,
    typeName: ZodFirstPartyTypeKind.ZodLiteral,
    ...processCreateParams(params)
  });
};
function createZodEnum(values, params) {
  return new ZodEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodEnum,
    ...processCreateParams(params)
  });
}
var ZodEnum = class _ZodEnum extends ZodType {
  _parse(input) {
    if (typeof input.data !== "string") {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(this._def.values);
    }
    if (!this._cache.has(input.data)) {
      const ctx = this._getOrReturnCtx(input);
      const expectedValues = this._def.values;
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Values() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  get Enum() {
    const enumValues = {};
    for (const val of this._def.values) {
      enumValues[val] = val;
    }
    return enumValues;
  }
  extract(values, newDef = this._def) {
    return _ZodEnum.create(values, {
      ...this._def,
      ...newDef
    });
  }
  exclude(values, newDef = this._def) {
    return _ZodEnum.create(this.options.filter((opt) => !values.includes(opt)), {
      ...this._def,
      ...newDef
    });
  }
};
ZodEnum.create = createZodEnum;
var ZodNativeEnum = class extends ZodType {
  _parse(input) {
    const nativeEnumValues = util.getValidEnumValues(this._def.values);
    const ctx = this._getOrReturnCtx(input);
    if (ctx.parsedType !== ZodParsedType.string && ctx.parsedType !== ZodParsedType.number) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        expected: util.joinValues(expectedValues),
        received: ctx.parsedType,
        code: ZodIssueCode.invalid_type
      });
      return INVALID;
    }
    if (!this._cache) {
      this._cache = new Set(util.getValidEnumValues(this._def.values));
    }
    if (!this._cache.has(input.data)) {
      const expectedValues = util.objectValues(nativeEnumValues);
      addIssueToContext(ctx, {
        received: ctx.data,
        code: ZodIssueCode.invalid_enum_value,
        options: expectedValues
      });
      return INVALID;
    }
    return OK(input.data);
  }
  get enum() {
    return this._def.values;
  }
};
ZodNativeEnum.create = (values, params) => {
  return new ZodNativeEnum({
    values,
    typeName: ZodFirstPartyTypeKind.ZodNativeEnum,
    ...processCreateParams(params)
  });
};
var ZodPromise = class extends ZodType {
  unwrap() {
    return this._def.type;
  }
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    if (ctx.parsedType !== ZodParsedType.promise && ctx.common.async === false) {
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.promise,
        received: ctx.parsedType
      });
      return INVALID;
    }
    const promisified = ctx.parsedType === ZodParsedType.promise ? ctx.data : Promise.resolve(ctx.data);
    return OK(promisified.then((data) => {
      return this._def.type.parseAsync(data, {
        path: ctx.path,
        errorMap: ctx.common.contextualErrorMap
      });
    }));
  }
};
ZodPromise.create = (schema, params) => {
  return new ZodPromise({
    type: schema,
    typeName: ZodFirstPartyTypeKind.ZodPromise,
    ...processCreateParams(params)
  });
};
var ZodEffects = class extends ZodType {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === ZodFirstPartyTypeKind.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    const effect = this._def.effect || null;
    const checkCtx = {
      addIssue: (arg) => {
        addIssueToContext(ctx, arg);
        if (arg.fatal) {
          status.abort();
        } else {
          status.dirty();
        }
      },
      get path() {
        return ctx.path;
      }
    };
    checkCtx.addIssue = checkCtx.addIssue.bind(checkCtx);
    if (effect.type === "preprocess") {
      const processed = effect.transform(ctx.data, checkCtx);
      if (ctx.common.async) {
        return Promise.resolve(processed).then(async (processed2) => {
          if (status.value === "aborted")
            return INVALID;
          const result = await this._def.schema._parseAsync({
            data: processed2,
            path: ctx.path,
            parent: ctx
          });
          if (result.status === "aborted")
            return INVALID;
          if (result.status === "dirty")
            return DIRTY(result.value);
          if (status.value === "dirty")
            return DIRTY(result.value);
          return result;
        });
      } else {
        if (status.value === "aborted")
          return INVALID;
        const result = this._def.schema._parseSync({
          data: processed,
          path: ctx.path,
          parent: ctx
        });
        if (result.status === "aborted")
          return INVALID;
        if (result.status === "dirty")
          return DIRTY(result.value);
        if (status.value === "dirty")
          return DIRTY(result.value);
        return result;
      }
    }
    if (effect.type === "refinement") {
      const executeRefinement = (acc) => {
        const result = effect.refinement(acc, checkCtx);
        if (ctx.common.async) {
          return Promise.resolve(result);
        }
        if (result instanceof Promise) {
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        }
        return acc;
      };
      if (ctx.common.async === false) {
        const inner = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inner.status === "aborted")
          return INVALID;
        if (inner.status === "dirty")
          status.dirty();
        executeRefinement(inner.value);
        return { status: status.value, value: inner.value };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((inner) => {
          if (inner.status === "aborted")
            return INVALID;
          if (inner.status === "dirty")
            status.dirty();
          return executeRefinement(inner.value).then(() => {
            return { status: status.value, value: inner.value };
          });
        });
      }
    }
    if (effect.type === "transform") {
      if (ctx.common.async === false) {
        const base = this._def.schema._parseSync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (!isValid(base))
          return INVALID;
        const result = effect.transform(base.value, checkCtx);
        if (result instanceof Promise) {
          throw new Error(`Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`);
        }
        return { status: status.value, value: result };
      } else {
        return this._def.schema._parseAsync({ data: ctx.data, path: ctx.path, parent: ctx }).then((base) => {
          if (!isValid(base))
            return INVALID;
          return Promise.resolve(effect.transform(base.value, checkCtx)).then((result) => ({
            status: status.value,
            value: result
          }));
        });
      }
    }
    util.assertNever(effect);
  }
};
ZodEffects.create = (schema, effect, params) => {
  return new ZodEffects({
    schema,
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    effect,
    ...processCreateParams(params)
  });
};
ZodEffects.createWithPreprocess = (preprocess, schema, params) => {
  return new ZodEffects({
    schema,
    effect: { type: "preprocess", transform: preprocess },
    typeName: ZodFirstPartyTypeKind.ZodEffects,
    ...processCreateParams(params)
  });
};
var ZodOptional = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.undefined) {
      return OK(void 0);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodOptional.create = (type, params) => {
  return new ZodOptional({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodOptional,
    ...processCreateParams(params)
  });
};
var ZodNullable = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType === ZodParsedType.null) {
      return OK(null);
    }
    return this._def.innerType._parse(input);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodNullable.create = (type, params) => {
  return new ZodNullable({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodNullable,
    ...processCreateParams(params)
  });
};
var ZodDefault = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    let data = ctx.data;
    if (ctx.parsedType === ZodParsedType.undefined) {
      data = this._def.defaultValue();
    }
    return this._def.innerType._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
};
ZodDefault.create = (type, params) => {
  return new ZodDefault({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodDefault,
    defaultValue: typeof params.default === "function" ? params.default : () => params.default,
    ...processCreateParams(params)
  });
};
var ZodCatch = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const newCtx = {
      ...ctx,
      common: {
        ...ctx.common,
        issues: []
      }
    };
    const result = this._def.innerType._parse({
      data: newCtx.data,
      path: newCtx.path,
      parent: {
        ...newCtx
      }
    });
    if (isAsync(result)) {
      return result.then((result2) => {
        return {
          status: "valid",
          value: result2.status === "valid" ? result2.value : this._def.catchValue({
            get error() {
              return new ZodError(newCtx.common.issues);
            },
            input: newCtx.data
          })
        };
      });
    } else {
      return {
        status: "valid",
        value: result.status === "valid" ? result.value : this._def.catchValue({
          get error() {
            return new ZodError(newCtx.common.issues);
          },
          input: newCtx.data
        })
      };
    }
  }
  removeCatch() {
    return this._def.innerType;
  }
};
ZodCatch.create = (type, params) => {
  return new ZodCatch({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodCatch,
    catchValue: typeof params.catch === "function" ? params.catch : () => params.catch,
    ...processCreateParams(params)
  });
};
var ZodNaN = class extends ZodType {
  _parse(input) {
    const parsedType = this._getType(input);
    if (parsedType !== ZodParsedType.nan) {
      const ctx = this._getOrReturnCtx(input);
      addIssueToContext(ctx, {
        code: ZodIssueCode.invalid_type,
        expected: ZodParsedType.nan,
        received: ctx.parsedType
      });
      return INVALID;
    }
    return { status: "valid", value: input.data };
  }
};
ZodNaN.create = (params) => {
  return new ZodNaN({
    typeName: ZodFirstPartyTypeKind.ZodNaN,
    ...processCreateParams(params)
  });
};
var BRAND = Symbol("zod_brand");
var ZodBranded = class extends ZodType {
  _parse(input) {
    const { ctx } = this._processInputParams(input);
    const data = ctx.data;
    return this._def.type._parse({
      data,
      path: ctx.path,
      parent: ctx
    });
  }
  unwrap() {
    return this._def.type;
  }
};
var ZodPipeline = class _ZodPipeline extends ZodType {
  _parse(input) {
    const { status, ctx } = this._processInputParams(input);
    if (ctx.common.async) {
      const handleAsync = async () => {
        const inResult = await this._def.in._parseAsync({
          data: ctx.data,
          path: ctx.path,
          parent: ctx
        });
        if (inResult.status === "aborted")
          return INVALID;
        if (inResult.status === "dirty") {
          status.dirty();
          return DIRTY(inResult.value);
        } else {
          return this._def.out._parseAsync({
            data: inResult.value,
            path: ctx.path,
            parent: ctx
          });
        }
      };
      return handleAsync();
    } else {
      const inResult = this._def.in._parseSync({
        data: ctx.data,
        path: ctx.path,
        parent: ctx
      });
      if (inResult.status === "aborted")
        return INVALID;
      if (inResult.status === "dirty") {
        status.dirty();
        return {
          status: "dirty",
          value: inResult.value
        };
      } else {
        return this._def.out._parseSync({
          data: inResult.value,
          path: ctx.path,
          parent: ctx
        });
      }
    }
  }
  static create(a, b) {
    return new _ZodPipeline({
      in: a,
      out: b,
      typeName: ZodFirstPartyTypeKind.ZodPipeline
    });
  }
};
var ZodReadonly = class extends ZodType {
  _parse(input) {
    const result = this._def.innerType._parse(input);
    const freeze = (data) => {
      if (isValid(data)) {
        data.value = Object.freeze(data.value);
      }
      return data;
    };
    return isAsync(result) ? result.then((data) => freeze(data)) : freeze(result);
  }
  unwrap() {
    return this._def.innerType;
  }
};
ZodReadonly.create = (type, params) => {
  return new ZodReadonly({
    innerType: type,
    typeName: ZodFirstPartyTypeKind.ZodReadonly,
    ...processCreateParams(params)
  });
};
function cleanParams(params, data) {
  const p = typeof params === "function" ? params(data) : typeof params === "string" ? { message: params } : params;
  const p2 = typeof p === "string" ? { message: p } : p;
  return p2;
}
function custom(check, _params = {}, fatal) {
  if (check)
    return ZodAny.create().superRefine((data, ctx) => {
      const r = check(data);
      if (r instanceof Promise) {
        return r.then((r2) => {
          if (!r2) {
            const params = cleanParams(_params, data);
            const _fatal = params.fatal ?? fatal ?? true;
            ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
          }
        });
      }
      if (!r) {
        const params = cleanParams(_params, data);
        const _fatal = params.fatal ?? fatal ?? true;
        ctx.addIssue({ code: "custom", ...params, fatal: _fatal });
      }
      return;
    });
  return ZodAny.create();
}
var late = {
  object: ZodObject.lazycreate
};
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind2) {
  ZodFirstPartyTypeKind2["ZodString"] = "ZodString";
  ZodFirstPartyTypeKind2["ZodNumber"] = "ZodNumber";
  ZodFirstPartyTypeKind2["ZodNaN"] = "ZodNaN";
  ZodFirstPartyTypeKind2["ZodBigInt"] = "ZodBigInt";
  ZodFirstPartyTypeKind2["ZodBoolean"] = "ZodBoolean";
  ZodFirstPartyTypeKind2["ZodDate"] = "ZodDate";
  ZodFirstPartyTypeKind2["ZodSymbol"] = "ZodSymbol";
  ZodFirstPartyTypeKind2["ZodUndefined"] = "ZodUndefined";
  ZodFirstPartyTypeKind2["ZodNull"] = "ZodNull";
  ZodFirstPartyTypeKind2["ZodAny"] = "ZodAny";
  ZodFirstPartyTypeKind2["ZodUnknown"] = "ZodUnknown";
  ZodFirstPartyTypeKind2["ZodNever"] = "ZodNever";
  ZodFirstPartyTypeKind2["ZodVoid"] = "ZodVoid";
  ZodFirstPartyTypeKind2["ZodArray"] = "ZodArray";
  ZodFirstPartyTypeKind2["ZodObject"] = "ZodObject";
  ZodFirstPartyTypeKind2["ZodUnion"] = "ZodUnion";
  ZodFirstPartyTypeKind2["ZodDiscriminatedUnion"] = "ZodDiscriminatedUnion";
  ZodFirstPartyTypeKind2["ZodIntersection"] = "ZodIntersection";
  ZodFirstPartyTypeKind2["ZodTuple"] = "ZodTuple";
  ZodFirstPartyTypeKind2["ZodRecord"] = "ZodRecord";
  ZodFirstPartyTypeKind2["ZodMap"] = "ZodMap";
  ZodFirstPartyTypeKind2["ZodSet"] = "ZodSet";
  ZodFirstPartyTypeKind2["ZodFunction"] = "ZodFunction";
  ZodFirstPartyTypeKind2["ZodLazy"] = "ZodLazy";
  ZodFirstPartyTypeKind2["ZodLiteral"] = "ZodLiteral";
  ZodFirstPartyTypeKind2["ZodEnum"] = "ZodEnum";
  ZodFirstPartyTypeKind2["ZodEffects"] = "ZodEffects";
  ZodFirstPartyTypeKind2["ZodNativeEnum"] = "ZodNativeEnum";
  ZodFirstPartyTypeKind2["ZodOptional"] = "ZodOptional";
  ZodFirstPartyTypeKind2["ZodNullable"] = "ZodNullable";
  ZodFirstPartyTypeKind2["ZodDefault"] = "ZodDefault";
  ZodFirstPartyTypeKind2["ZodCatch"] = "ZodCatch";
  ZodFirstPartyTypeKind2["ZodPromise"] = "ZodPromise";
  ZodFirstPartyTypeKind2["ZodBranded"] = "ZodBranded";
  ZodFirstPartyTypeKind2["ZodPipeline"] = "ZodPipeline";
  ZodFirstPartyTypeKind2["ZodReadonly"] = "ZodReadonly";
})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
var instanceOfType = (cls, params = {
  message: `Input not instance of ${cls.name}`
}) => custom((data) => data instanceof cls, params);
var stringType = ZodString.create;
var numberType = ZodNumber.create;
var nanType = ZodNaN.create;
var bigIntType = ZodBigInt.create;
var booleanType = ZodBoolean.create;
var dateType = ZodDate.create;
var symbolType = ZodSymbol.create;
var undefinedType = ZodUndefined.create;
var nullType = ZodNull.create;
var anyType = ZodAny.create;
var unknownType = ZodUnknown.create;
var neverType = ZodNever.create;
var voidType = ZodVoid.create;
var arrayType = ZodArray.create;
var objectType = ZodObject.create;
var strictObjectType = ZodObject.strictCreate;
var unionType = ZodUnion.create;
var discriminatedUnionType = ZodDiscriminatedUnion.create;
var intersectionType = ZodIntersection.create;
var tupleType = ZodTuple.create;
var recordType = ZodRecord.create;
var mapType = ZodMap.create;
var setType = ZodSet.create;
var functionType = ZodFunction.create;
var lazyType = ZodLazy.create;
var literalType = ZodLiteral.create;
var enumType = ZodEnum.create;
var nativeEnumType = ZodNativeEnum.create;
var promiseType = ZodPromise.create;
var effectsType = ZodEffects.create;
var optionalType = ZodOptional.create;
var nullableType = ZodNullable.create;
var preprocessType = ZodEffects.createWithPreprocess;
var pipelineType = ZodPipeline.create;
var ostring = () => stringType().optional();
var onumber = () => numberType().optional();
var oboolean = () => booleanType().optional();
var coerce = {
  string: (arg) => ZodString.create({ ...arg, coerce: true }),
  number: (arg) => ZodNumber.create({ ...arg, coerce: true }),
  boolean: (arg) => ZodBoolean.create({
    ...arg,
    coerce: true
  }),
  bigint: (arg) => ZodBigInt.create({ ...arg, coerce: true }),
  date: (arg) => ZodDate.create({ ...arg, coerce: true })
};
var NEVER = INVALID;

// ../../../shared/src/heartbeat.ts
var COMPONENT_KINDS = [
  "core",
  "os",
  "supervisor",
  "agent",
  "addon",
  "integration",
  "device"
];
var version = external_exports.string().max(100).nullable();
var componentSchema = external_exports.object({
  /**
   * Eindeutig je Gateway und stabil über Heartbeats hinweg:
   * `core`, `os`, `supervisor`, `addon:<slug>` oder `entity:<update-entity-id>`.
   */
  key: external_exports.string().min(1).max(255),
  kind: external_exports.enum(COMPONENT_KINDS),
  name: external_exports.string().min(1).max(255),
  installedVersion: version,
  latestVersion: version,
  updateAvailable: external_exports.boolean(),
  /** Läuft gerade ein Update (laut Home Assistant)? */
  inProgress: external_exports.boolean().default(false),
  /** Add-ons: `started`, `stopped`, `error`, … */
  state: external_exports.string().max(50).nullable().default(null),
  releaseUrl: external_exports.string().max(500).nullable().default(null)
});
var integrationSchema = external_exports.object({
  /** Config-Entry-ID; leer für Integrationen ohne Eintrag (z. B. YAML). */
  entryId: external_exports.string().max(100).nullable().default(null),
  domain: external_exports.string().min(1).max(100),
  title: external_exports.string().max(255),
  /** Zustand des Config-Entries: `loaded`, `setup_error`, `setup_retry`, `not_loaded`, … */
  state: external_exports.string().max(50),
  /** Nur Custom-Integrationen bringen eine eigene Version mit. */
  version: version.default(null),
  custom: external_exports.boolean().default(false)
});
var nonNegative = external_exports.number().nonnegative();
var count = external_exports.number().int().nonnegative().nullable();
var optionalText = (max) => external_exports.string().max(max).nullable().default(null);
var REPAIR_SEVERITIES = ["critical", "error", "warning"];
var haRepairSchema = external_exports.object({
  /** Integration, die die Reparatur meldet, z. B. `hassio` oder `homeassistant`. */
  domain: external_exports.string().min(1).max(100),
  issueId: external_exports.string().min(1).max(255),
  severity: external_exports.enum(REPAIR_SEVERITIES).catch("warning"),
  /** Titel in der Sprache von Home Assistant; ohne Übersetzung der technische Schlüssel. */
  title: external_exports.string().min(1).max(500),
  learnMoreUrl: optionalText(500),
  /** Lässt sich in Home Assistant über „Reparieren“ beheben. */
  fixable: external_exports.boolean().default(false),
  /** Ab dieser HA-Version funktioniert etwas nicht mehr. */
  breaksInVersion: optionalText(50),
  createdAt: optionalText(50)
});
var haNotificationSchema = external_exports.object({
  id: external_exports.string().min(1).max(255),
  title: optionalText(500),
  message: external_exports.string().max(4e3),
  createdAt: optionalText(50)
});
var homeAssistantInfoSchema = external_exports.object({
  version: optionalText(100),
  /** Port der Web-Oberfläche (Standard 8123). */
  port: external_exports.number().int().min(1).max(65535).nullable().default(null),
  /** Web-Oberfläche per HTTPS (eigenes Zertifikat in HA). */
  ssl: external_exports.boolean().nullable().default(null),
  internalUrl: optionalText(500),
  externalUrl: optionalText(500),
  entities: count.default(null),
  areas: count.default(null),
  automations: count.default(null),
  repairs: external_exports.array(haRepairSchema).max(200).default([]),
  /** Ab Agent 0.7.0. */
  notifications: external_exports.array(haNotificationSchema).max(100).default([])
});
var resourcesSchema = external_exports.object({
  /** CPU-Auslastung des Hosts in Prozent (0–100). */
  cpuPercent: external_exports.number().min(0).max(100).nullable(),
  load1: nonNegative.nullable(),
  load5: nonNegative.nullable(),
  load15: nonNegative.nullable(),
  memoryTotalBytes: nonNegative.nullable(),
  memoryUsedBytes: nonNegative.nullable(),
  diskTotalBytes: nonNegative.nullable(),
  diskUsedBytes: nonNegative.nullable(),
  temperatureC: external_exports.number().min(-50).max(150).nullable(),
  uptimeSeconds: nonNegative.nullable()
});
var systemInfoSchema = external_exports.object({
  hostname: external_exports.string().max(255).nullable(),
  /** Hardware-Board laut HA OS, z. B. `rpi5-64`, `green`, `generic-x86-64`. */
  board: external_exports.string().max(100).nullable(),
  arch: external_exports.string().max(50).nullable(),
  operatingSystem: external_exports.string().max(255).nullable(),
  kernel: external_exports.string().max(100).nullable(),
  timezone: external_exports.string().max(100).nullable()
});
var networkInterfaceSchema = external_exports.object({
  name: external_exports.string().min(1).max(50),
  /** z. B. `ethernet`, `wireless`, `vlan`. */
  type: external_exports.string().max(50).nullable().default(null),
  mac: external_exports.string().max(50).nullable(),
  /** Adressen in CIDR-Schreibweise, z. B. `192.168.1.20/24`. */
  ipv4: external_exports.array(external_exports.string().max(50)).max(20).default([]),
  connected: external_exports.boolean().nullable().default(null),
  primary: external_exports.boolean().default(false)
});
var heartbeatSchema = external_exports.object({
  agentVersion: external_exports.string().min(1).max(50),
  /** Zeitpunkt der Erhebung auf dem Gateway (ISO-8601). */
  collectedAt: external_exports.string().datetime({ offset: true }),
  system: systemInfoSchema,
  /** Host-Interfaces aus der Supervisor-API (MACs für die Zuordnung in NetBird). */
  networkInterfaces: external_exports.array(networkInterfaceSchema).max(50),
  resources: resourcesSchema,
  components: external_exports.array(componentSchema).max(1e3),
  integrations: external_exports.array(integrationSchema).max(2e3),
  /** Ab Agent 0.6.0; ältere Agenten schicken nichts. */
  homeAssistant: homeAssistantInfoSchema.nullable().default(null),
  /** Teilfehler bei der Erhebung, z. B. „WebSocket zu Home Assistant nicht erreichbar“. */
  collectErrors: external_exports.array(external_exports.string().max(500)).max(50).default([])
});

// ../../../shared/src/commands.ts
var agentUpdateCommandSchema = external_exports.object({
  id: external_exports.string(),
  type: external_exports.literal("update"),
  target: external_exports.object({
    key: external_exports.string(),
    kind: external_exports.enum(COMPONENT_KINDS),
    name: external_exports.string(),
    /** Version, auf die aktualisiert werden soll (zur Kontrolle). */
    version: external_exports.string().nullable()
  }),
  options: external_exports.object({
    /** Vor dem Update ein Teil-Backup anlegen (Core und Add-ons). */
    backup: external_exports.boolean()
  })
});
var agentRestoreCommandSchema = external_exports.object({
  id: external_exports.string(),
  type: external_exports.literal("restore"),
  backup: external_exports.object({ id: external_exports.string(), slug: external_exports.string(), name: external_exports.string() })
});
var agentBackupCommandSchema = external_exports.object({
  id: external_exports.string(),
  type: external_exports.literal("backup")
});
var agentCommandSchema = external_exports.discriminatedUnion("type", [
  agentUpdateCommandSchema,
  agentRestoreCommandSchema,
  agentBackupCommandSchema
]);
var gatewaySetupSchema = external_exports.object({
  remoteAccess: external_exports.boolean(),
  /** Edge kennt das Gerät schon in NetBird: kein neuer Setup-Key nötig. */
  netbirdJoined: external_exports.boolean(),
  backupEnabled: external_exports.boolean()
});
var heartbeatResponseSchema = external_exports.object({
  commands: external_exports.array(agentCommandSchema),
  /** Gewünschter Abstand bis zum nächsten Heartbeat. */
  heartbeatIntervalSeconds: external_exports.number().int().positive(),
  /** Soll-Zustand der Einrichtung (siehe `GatewaySetup`). */
  setup: gatewaySetupSchema
});
var commandResultSchema = external_exports.object({
  status: external_exports.enum(["running", "succeeded", "failed"]),
  message: external_exports.string().max(2e3).optional()
});
var startUpdatesSchema = external_exports.object({
  keys: external_exports.array(external_exports.string().min(1)).min(1).max(200),
  backup: external_exports.boolean().default(true)
});

// ../../../shared/src/gateway.ts
var optionalText2 = (max) => external_exports.string().trim().max(max).transform((v) => v === "" ? null : v).nullable().optional();
var createGatewaySchema = external_exports.object({
  name: external_exports.string().trim().min(1, "Name ist erforderlich").max(120),
  customerName: optionalText2(200),
  location: optionalText2(200),
  notes: optionalText2(2e3),
  /** Fernzugriff: Der Agent richtet NetBird ein (Setup-Key holt er bei Edge ab). */
  remoteAccess: external_exports.boolean().default(true),
  /** Backups: HA sichert automatisch, der Agent lädt die Backups nach Edge hoch. */
  backupEnabled: external_exports.boolean().default(true)
});
var updateGatewaySchema = createGatewaySchema.partial();

// ../../../shared/src/netbird.ts
var text = external_exports.string().nullish().catch(null);
var bool = external_exports.boolean().nullish().catch(null);
var netbirdPeerSchema = external_exports.object({
  id: external_exports.string().min(1),
  name: external_exports.string().catch(""),
  hostname: text,
  dns_label: text,
  ip: text,
  connection_ip: text,
  connected: bool,
  last_seen: text,
  os: text,
  version: text,
  country_code: text,
  city_name: text,
  login_expiration_enabled: bool,
  login_expired: bool,
  last_login: text,
  approval_required: bool,
  network_addresses: external_exports.array(external_exports.object({ net_ip: text, mac: text })).nullish().catch(null),
  groups: external_exports.array(external_exports.object({ id: external_exports.string(), name: text })).nullish().catch(null)
});
var assignNetbirdPeerSchema = external_exports.object({
  /** `null` hebt die manuelle Zuordnung auf; danach gilt wieder die MAC-Zuordnung. */
  peerId: external_exports.string().min(1).max(100).nullable()
});

// ../../../shared/src/device.ts
var enrollRequestSchema = external_exports.object({
  installCode: external_exports.string().trim().min(1).max(64),
  /** Öffentlicher Ed25519-Schlüssel als JWK-`x` (base64url, 32 Byte). */
  publicKey: external_exports.string().regex(/^[A-Za-z0-9_-]{43}$/, "Ed25519-Schl\xFCssel (base64url) erwartet")
});

// ../../../shared/src/backup.ts
var MAX_BACKUP_BYTES = 50 * 1024 ** 3;
var startBackupUploadSchema = external_exports.object({
  slug: external_exports.string().min(1).max(64).regex(/^[A-Za-z0-9_-]+$/),
  name: external_exports.string().trim().min(1).max(200),
  takenAt: external_exports.string().datetime({ offset: true }),
  sizeBytes: external_exports.number().int().positive().max(MAX_BACKUP_BYTES),
  encrypted: external_exports.boolean().default(true)
});
var finishBackupUploadSchema = external_exports.object({
  status: external_exports.enum(["complete", "failed"]),
  message: external_exports.string().max(2e3).optional()
});
var backupPasswordSchema = external_exports.object({
  password: external_exports.string().min(1).max(500)
});

// ../../../shared/src/settings.ts
var HEARTBEAT_INTERVAL_LIMITS = { min: 10, max: 3600 };
var METRICS_SAMPLE_LIMITS = { min: 0, max: 86400 };
var updateEdgeSettingsSchema = external_exports.object({
  heartbeatIntervalSeconds: external_exports.number().int().min(HEARTBEAT_INTERVAL_LIMITS.min).max(HEARTBEAT_INTERVAL_LIMITS.max).optional(),
  metricsSampleSeconds: external_exports.number().int().min(METRICS_SAMPLE_LIMITS.min).max(METRICS_SAMPLE_LIMITS.max).optional(),
  /** Gruppen-ID aus NetBird; `null` setzt auf den Standard zurück. */
  netbirdGroupId: external_exports.string().trim().min(1).max(100).nullable().optional()
}).strict();

// src/api.ts
var EdgeApiError = class extends Error {
  constructor(status, message4, code) {
    super(message4);
    this.status = status;
    this.code = code;
    this.name = "EdgeApiError";
  }
};
function createEdgeApi(baseUrl, auth, fetchImpl = fetch) {
  const base = baseUrl.replace(/\/+$/, "");
  async function request(method, path4, body, bearer = auth ? auth() : null) {
    const res = await fetchImpl(`${base}${path4}`, {
      method,
      headers: {
        ...bearer ? { Authorization: `Bearer ${bearer}` } : {},
        ...body === void 0 ? {} : { "Content-Type": "application/json" },
        Accept: "application/json"
      },
      body: body === void 0 ? void 0 : JSON.stringify(body),
      signal: AbortSignal.timeout(3e4)
    });
    if (res.status === 204) return void 0;
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      throw new EdgeApiError(
        res.status,
        data?.error?.message ?? `Edge-API ${path4} antwortet mit ${res.status}`,
        data?.error?.code
      );
    }
    return data;
  }
  return {
    async enroll(input) {
      return await request("POST", "/agent/enroll", input, null);
    },
    async heartbeat(hb) {
      return heartbeatResponseSchema.parse(await request("POST", "/agent/heartbeat", hb));
    },
    async report(commandId, result) {
      await request("POST", `/agent/commands/${encodeURIComponent(commandId)}/result`, result);
    },
    async knownBackups() {
      return await request("GET", "/agent/backups");
    },
    async startBackupUpload(input) {
      return await request("POST", "/agent/backups", input);
    },
    async finishBackupUpload(backupId, result) {
      return await request(
        "POST",
        `/agent/backups/${encodeURIComponent(backupId)}/finish`,
        result
      );
    },
    async putBackupPassword(password) {
      await request("PUT", "/agent/backup-password", { password });
    },
    async backupDownload(backupId) {
      return await request(
        "GET",
        `/agent/backups/${encodeURIComponent(backupId)}/download`
      );
    },
    async netbirdSetupKey() {
      return await request("POST", "/agent/netbird/setup-key", {});
    }
  };
}

// src/agent.ts
var DEFAULT_INTERVAL_SECONDS = 60;
var MAX_BACKOFF_SECONDS = 300;
var message = (err) => err instanceof Error ? err.message : String(err);
function abortableSleep(ms, signal) {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      resolve();
    });
  });
}
function createAgent(deps) {
  const sleep2 = deps.sleep ?? abortableSleep;
  const queue = [];
  const seen = /* @__PURE__ */ new Set();
  let worker = null;
  async function report(cmd, status, msg) {
    try {
      await deps.api.report(cmd.id, { status, ...msg ? { message: msg.slice(0, 2e3) } : {} });
    } catch (err) {
      deps.log.warn(`R\xFCckmeldung zu ${cmd.id} fehlgeschlagen: ${message(err)}`);
    }
  }
  async function drain() {
    while (queue.length > 0) {
      const cmd = queue.shift();
      const label = cmd.type === "restore" ? `Wiederherstellung von \u201E${cmd.backup.name}\u201C` : cmd.type === "backup" ? "Backup aus Edge" : `Update ${cmd.target.name} (${cmd.target.key})`;
      deps.log.info(
        cmd.type === "update" ? `${label} \u2192 ${cmd.target.version ?? "neueste"}` : label
      );
      await report(cmd, "running");
      try {
        const done = await deps.execute(cmd);
        deps.log.info(`${label} abgeschlossen`);
        await report(cmd, "succeeded", done || void 0);
      } catch (err) {
        deps.log.error(`${label} fehlgeschlagen: ${message(err)}`);
        await report(cmd, "failed", message(err));
      }
    }
  }
  function enqueue(commands) {
    for (const cmd of commands) {
      if (seen.has(cmd.id)) continue;
      seen.add(cmd.id);
      queue.push(cmd);
    }
    if (!worker && queue.length > 0) {
      worker = drain().finally(() => {
        worker = null;
      });
    }
  }
  async function tick() {
    const hb = await deps.collect();
    const res = await deps.api.heartbeat(hb);
    enqueue(res.commands);
    deps.onSetup?.(res.setup);
    return res.heartbeatIntervalSeconds;
  }
  async function run(signal) {
    let interval = DEFAULT_INTERVAL_SECONDS;
    let failures = 0;
    while (!signal?.aborted) {
      let wait;
      try {
        interval = await tick();
        if (failures > 0) deps.log.info("Verbindung zur Edge-API wieder hergestellt");
        failures = 0;
        wait = interval;
      } catch (err) {
        failures++;
        if (err instanceof EdgeApiError && err.status === 401) {
          deps.log.error(
            "Edge lehnt die Anmeldung ab: Gateway wurde in Edge neu angemeldet oder gesperrt. Neuen Installationscode aus Edge in der Add-on-Konfiguration eintragen und neu starten."
          );
        } else {
          deps.log.warn(`Heartbeat fehlgeschlagen: ${message(err)}`);
        }
        wait = Math.min(MAX_BACKOFF_SECONDS, 15 * 2 ** Math.min(failures - 1, 5));
      }
      await sleep2(wait * 1e3, signal);
    }
    await worker;
  }
  return { tick, run, enqueue, idle: () => worker ?? Promise.resolve() };
}

// src/backups.ts
function isLocalBackup(b) {
  if (Array.isArray(b.locations)) return b.locations.some((l) => l === null || l === ".local");
  return (b.location ?? null) === null;
}
async function* fixedChunks(source, size) {
  let buffer = Buffer.alloc(0);
  for await (const part of source) {
    buffer = buffer.length === 0 ? Buffer.from(part) : Buffer.concat([buffer, part]);
    while (buffer.length >= size) {
      yield buffer.subarray(0, size);
      buffer = buffer.subarray(size);
    }
  }
  if (buffer.length > 0) yield buffer;
}
var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function uploadToSession(opts) {
  const doFetch = opts.fetch ?? fetch;
  let offset = 0;
  for await (const chunk of fixedChunks(opts.source, opts.chunkBytes)) {
    const end = offset + chunk.length - 1;
    if (end >= opts.total) throw new Error("Backup ist gr\xF6\xDFer als angemeldet");
    for (let attempt = 1; ; attempt++) {
      let res = null;
      let failure;
      try {
        res = await doFetch(opts.uploadUrl, {
          method: "PUT",
          // Keine Authorization: Die Upload-URL ist vorab autorisiert.
          headers: {
            "Content-Length": String(chunk.length),
            "Content-Range": `bytes ${offset}-${end}/${opts.total}`
          },
          body: chunk,
          signal: AbortSignal.timeout(5 * 6e4)
        });
        if (res.ok) break;
        failure = `Upload-Teil ${offset}: HTTP ${res.status}`;
      } catch (err) {
        failure = `Upload-Teil ${offset}: ${err.message}`;
      }
      const retryable = !res || res.status >= 500 || res.status === 429;
      if (!retryable || attempt >= 3) throw new Error(failure);
      await sleep((opts.retryDelayMs ?? 5e3) * attempt);
    }
    offset += chunk.length;
  }
  if (offset !== opts.total) {
    throw new Error(`Backup unvollst\xE4ndig gelesen (${offset} von ${opts.total} Byte)`);
  }
}
async function uploadOne(b, deps) {
  const { stream, length } = await deps.supervisor.download(
    `/backups/${encodeURIComponent(b.slug)}/download`
  );
  if (!length) {
    stream.destroy();
    throw new Error(`Backup ${b.slug}: Gr\xF6\xDFe unbekannt (kein Content-Length)`);
  }
  let session;
  try {
    session = await deps.api.startBackupUpload({
      slug: b.slug,
      name: b.name || b.slug,
      takenAt: new Date(b.date).toISOString(),
      sizeBytes: length,
      encrypted: b.protected ?? false
    });
  } catch (err) {
    stream.destroy();
    if (err instanceof EdgeApiError && err.code === "already_uploaded") return "skipped";
    throw err;
  }
  try {
    await uploadToSession({
      uploadUrl: session.uploadUrl,
      source: stream,
      total: length,
      chunkBytes: session.chunkBytes,
      fetch: deps.fetch,
      retryDelayMs: deps.retryDelayMs
    });
  } catch (err) {
    stream.destroy();
    await deps.api.finishBackupUpload(session.backupId, { status: "failed", message: err.message }).catch(() => void 0);
    throw err;
  }
  const result = await deps.api.finishBackupUpload(session.backupId, { status: "complete" });
  if (result.status !== "complete") {
    throw new Error(`Edge hat das Backup nicht best\xE4tigt: ${result.error ?? result.status}`);
  }
  return "done";
}
var lastPasswordSent = null;
async function readBackupPassword(haConnect) {
  const session = await haConnect();
  try {
    const info = await session.call({
      type: "backup/config/info"
    });
    return info?.config?.create_backup?.password || null;
  } finally {
    session.close();
  }
}
async function syncBackupPassword(deps) {
  if (!deps.haConnect) return;
  const password = await readBackupPassword(deps.haConnect);
  if (!password || password === lastPasswordSent) return;
  await deps.api.putBackupPassword(password);
  lastPasswordSent = password;
  deps.log.info("Schl\xFCssel der Backup-Verschl\xFCsselung an Edge \xFCbertragen");
}
async function createManualBackup(deps) {
  let password = null;
  if (deps.haConnect) {
    try {
      password = await readBackupPassword(deps.haConnect);
    } catch (err) {
      deps.log.warn(`Backup-Schl\xFCssel nicht lesbar: ${err.message}`);
    }
  }
  const stamp = (deps.now?.() ?? /* @__PURE__ */ new Date()).toISOString().slice(0, 16).replace("T", " ");
  const name = `SecuDomo Edge ${stamp}`;
  deps.log.info(`Backup \u201E${name}\u201C wird erstellt`);
  const res = await deps.supervisor.post(
    "/backups/new/full",
    { name, compressed: true, ...password ? { password } : {} },
    3 * 36e5
  );
  const slug = res?.slug ?? "?";
  deps.log.info(`Backup ${slug} erstellt`);
  return `Backup ${slug} erstellt${password ? " (verschl\xFCsselt)" : ""}, Upload nach Edge l\xE4uft`;
}
async function syncBackups(deps) {
  const now = deps.now?.() ?? /* @__PURE__ */ new Date();
  const maxAgeMs = (deps.maxAgeDays ?? 8) * 864e5;
  const { backups } = await deps.supervisor.get("/backups");
  const known = new Set((await deps.api.knownBackups()).slugs);
  const todo = (backups ?? []).filter((b) => !known.has(b.slug) && isLocalBackup(b)).filter((b) => now.getTime() - Date.parse(b.date) <= maxAgeMs).sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  const result = { uploaded: 0, skipped: 0, failed: 0 };
  for (const b of todo) {
    try {
      deps.log.info(`Backup \u201E${b.name}\u201C (${b.slug}) wird nach Edge hochgeladen`);
      const r = await uploadOne(b, deps);
      result[r === "done" ? "uploaded" : "skipped"]++;
      if (r === "done") deps.log.info(`Backup ${b.slug} gesichert`);
    } catch (err) {
      result.failed++;
      deps.log.warn(`Backup ${b.slug} nicht gesichert: ${err.message}`);
    }
  }
  return result;
}

// src/host.ts
import { readFile, readdir } from "node:fs/promises";
function parseCpuTimes(stat) {
  const line = stat.split("\n").find((l) => l.startsWith("cpu "));
  if (!line) return null;
  const values = line.trim().split(/\s+/).slice(1).map(Number);
  if (values.length < 4 || values.some((v) => !Number.isFinite(v))) return null;
  const counted = values.slice(0, 8);
  const idle = counted[3] + (counted[4] ?? 0);
  return { idle, total: counted.reduce((a, b) => a + b, 0) };
}
function cpuPercentBetween(prev, next) {
  const total = next.total - prev.total;
  if (total <= 0) return null;
  const busy = total - (next.idle - prev.idle);
  return Math.round(Math.min(100, Math.max(0, busy / total * 100)) * 10) / 10;
}
function parseMeminfo(text2) {
  const kb = (key) => {
    const m = new RegExp(`^${key}:\\s+(\\d+)\\s*kB`, "m").exec(text2);
    return m ? Number(m[1]) * 1024 : null;
  };
  const total = kb("MemTotal");
  const available = kb("MemAvailable");
  if (total == null || available == null) return null;
  return { totalBytes: total, usedBytes: Math.max(0, total - available) };
}
function parseLoadavg(text2) {
  const parts = text2.trim().split(/\s+/).slice(0, 3).map(Number);
  return parts.length === 3 && parts.every(Number.isFinite) ? parts : null;
}
function parseUptime(text2) {
  const v = Number(text2.trim().split(/\s+/)[0]);
  return Number.isFinite(v) ? Math.round(v) : null;
}
function pickTemperature(zones) {
  const valid = zones.filter((z) => Number.isFinite(z.milliC) && z.milliC > -5e4);
  if (valid.length === 0) return null;
  const cpu = valid.filter((z) => /cpu|soc|x86_pkg|package/i.test(z.type));
  const pool = cpu.length > 0 ? cpu : valid;
  return Math.round(Math.max(...pool.map((z) => z.milliC)) / 100) / 10;
}
var readText = (path4) => readFile(path4, "utf8").catch(() => null);
function createHostReader(root = "") {
  return {
    async cpuTimes() {
      const t = await readText(`${root}/proc/stat`);
      return t ? parseCpuTimes(t) : null;
    },
    async meminfo() {
      const t = await readText(`${root}/proc/meminfo`);
      return t ? parseMeminfo(t) : null;
    },
    async loadavg() {
      const t = await readText(`${root}/proc/loadavg`);
      return t ? parseLoadavg(t) : null;
    },
    async uptime() {
      const t = await readText(`${root}/proc/uptime`);
      return t ? parseUptime(t) : null;
    },
    async temperature() {
      const base = `${root}/sys/class/thermal`;
      const names = await readdir(base).catch(() => []);
      const zones = await Promise.all(
        names.filter((n) => n.startsWith("thermal_zone")).map(async (n) => ({
          type: (await readText(`${base}/${n}/type`))?.trim() ?? "",
          milliC: Number((await readText(`${base}/${n}/temp`))?.trim())
        }))
      );
      return pickTemperature(zones);
    }
  };
}

// src/collect.ts
var clip = (v, max = 255) => v == null || v === "" ? null : String(v).slice(0, max);
function versionComponent(key, name, info) {
  return {
    key,
    kind: key,
    name,
    installedVersion: clip(info.version, 100),
    latestVersion: clip(info.version_latest, 100),
    updateAvailable: Boolean(info.update_available),
    inProgress: false,
    state: null,
    releaseUrl: null
  };
}
function mapHomeAssistant(info) {
  const list = [];
  if (info.core) list.push(versionComponent("core", "Home Assistant Core", info.core));
  if (info.os?.version) list.push(versionComponent("os", "Home Assistant OS", info.os));
  if (info.supervisor) list.push(versionComponent("supervisor", "Supervisor", info.supervisor));
  return list;
}
function mapNetworkInterfaces(info) {
  return (info?.interfaces ?? []).filter((i) => i.interface).slice(0, 50).map((i) => ({
    name: String(i.interface).slice(0, 50),
    type: clip(i.type, 50),
    mac: clip(i.mac, 50),
    ipv4: (i.ipv4?.address ?? []).slice(0, 20).map((a) => String(a).slice(0, 50)),
    connected: i.connected ?? null,
    primary: Boolean(i.primary)
  }));
}
function mapAddons(addons, selfSlug) {
  return addons.map((a) => ({
    key: `addon:${a.slug}`,
    kind: a.slug === selfSlug ? "agent" : "addon",
    name: clip(a.name) ?? a.slug,
    installedVersion: clip(a.version, 100),
    latestVersion: clip(a.version_latest, 100),
    updateAvailable: Boolean(a.update_available),
    inProgress: false,
    state: clip(a.state, 50),
    releaseUrl: clip(a.url, 500)
  })).sort((a, b) => a.name.localeCompare(b.name));
}
function mapUpdateEntities(states, registry) {
  const platformOf = new Map(registry.map((e) => [e.entity_id, e.platform]));
  return states.filter((s) => s.entity_id.startsWith("update.")).filter((s) => platformOf.get(s.entity_id) !== "hassio").filter((s) => s.state !== "unavailable" && s.state !== "unknown").map((s) => {
    const a = s.attributes;
    const str = (k) => typeof a[k] === "string" ? a[k] : null;
    const platform = platformOf.get(s.entity_id);
    return {
      key: `entity:${s.entity_id}`,
      kind: platform === "hacs" ? "integration" : "device",
      name: clip(str("title") ?? str("friendly_name")) ?? s.entity_id,
      installedVersion: clip(str("installed_version"), 100),
      latestVersion: clip(str("latest_version"), 100),
      updateAvailable: s.state === "on",
      // `in_progress` ist bool oder ein Fortschritt in Prozent
      inProgress: a.in_progress === true || typeof a.in_progress === "number",
      state: null,
      releaseUrl: clip(str("release_url"), 500)
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}
function mapIntegrations(entries, manifests) {
  const manifestOf = new Map(manifests.map((m) => [m.domain, m]));
  return entries.map((e) => {
    const m = manifestOf.get(e.domain);
    const custom2 = m ? m.is_built_in === false : false;
    return {
      entryId: clip(e.entry_id, 100),
      domain: clip(e.domain, 100) ?? "unbekannt",
      title: clip(e.title) ?? "",
      state: clip(e.state, 50) ?? "unknown",
      version: custom2 ? clip(m?.version, 100) : null,
      custom: custom2
    };
  }).sort((a, b) => a.domain.localeCompare(b.domain) || a.title.localeCompare(b.title));
}
function fillPlaceholders(text2, values) {
  return text2.replace(/\{(\w+)\}/g, (m, k) => values?.[k] ?? m);
}
function mapRepairs(issues, translations) {
  const severities = REPAIR_SEVERITIES;
  return issues.filter((i) => !i.ignored && !i.dismissed_version).slice(0, 200).map((i) => {
    const key = i.translation_key || i.issue_id;
    const raw = translations[`component.${i.domain}.issues.${key}.title`];
    const title = raw ? fillPlaceholders(raw, i.translation_placeholders) : `${i.domain}: ${key}`;
    return {
      domain: i.domain.slice(0, 100),
      issueId: i.issue_id.slice(0, 255),
      severity: severities.includes(i.severity ?? "") ? i.severity : "warning",
      title: title.slice(0, 500),
      learnMoreUrl: clip(i.learn_more_url, 500),
      fixable: Boolean(i.is_fixable),
      breaksInVersion: clip(i.breaks_in_ha_version, 50),
      createdAt: clip(i.created, 50)
    };
  }).sort((a, b) => severities.indexOf(a.severity) - severities.indexOf(b.severity));
}
function mapNotifications(list) {
  return list.filter((n) => n.notification_id).map((n) => ({
    id: n.notification_id.slice(0, 255),
    title: clip(n.title, 500),
    message: (n.message ?? "").slice(0, 4e3),
    createdAt: clip(n.created_at, 50)
  })).sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? "")).slice(0, 100);
}
function mapHomeAssistantInfo(input) {
  const port = input.core?.port;
  return {
    version: clip(input.config?.version ?? input.core?.version, 100),
    port: typeof port === "number" && port > 0 && port < 65536 ? port : null,
    ssl: typeof input.core?.ssl === "boolean" ? input.core.ssl : null,
    internalUrl: clip(input.config?.internal_url, 500),
    externalUrl: clip(input.config?.external_url, 500),
    entities: input.states ? input.states.length : null,
    areas: input.areas ? input.areas.length : null,
    automations: input.states ? input.states.filter((s) => s.entity_id.startsWith("automation.")).length : null,
    repairs: input.repairs ?? [],
    notifications: input.notifications ?? []
  };
}
async function loadRepairs(call, language) {
  const res = await call({ type: "repairs/list_issues" });
  const open = (res?.issues ?? []).filter((i) => !i.ignored && !i.dismissed_version);
  if (open.length === 0) return [];
  let resources = {};
  try {
    const res2 = await call({
      type: "frontend/get_translations",
      language,
      category: "issues",
      integration: [...new Set(open.map((i) => i.domain))]
    });
    resources = res2?.resources ?? {};
  } catch {
  }
  return mapRepairs(open, resources);
}
var GB = 1024 ** 3;
var gbToBytes = (v) => v == null ? null : Math.round(v * GB);
var message2 = (err) => err instanceof Error ? err.message : String(err);
function createCollector(deps) {
  const sleep2 = deps.sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  const now = deps.now ?? (() => /* @__PURE__ */ new Date());
  let lastCpu = null;
  async function cpuPercent() {
    if (!lastCpu) {
      lastCpu = await deps.host.cpuTimes();
      await sleep2(1e3);
    }
    const next = await deps.host.cpuTimes();
    const value = lastCpu && next ? cpuPercentBetween(lastCpu, next) : null;
    lastCpu = next;
    return value;
  }
  return async function collect() {
    const errors = [];
    const settle = async (label, p) => {
      try {
        return await p;
      } catch (err) {
        errors.push(`${label}: ${message2(err)}`);
        return void 0;
      }
    };
    const sv = deps.supervisor;
    const [info, hostInfo, core, os, supervisor, addons, self, network] = await Promise.all([
      settle("Supervisor /info", sv.get("/info")),
      settle("Supervisor /host/info", sv.get("/host/info")),
      settle("Supervisor /core/info", sv.get("/core/info")),
      // Auf Installationen ohne HA OS antwortet /os/info mit Fehler: kein Erhebungsfehler.
      sv.get("/os/info").catch(() => void 0),
      settle("Supervisor /supervisor/info", sv.get("/supervisor/info")),
      settle("Supervisor /addons", sv.get("/addons")),
      sv.get("/addons/self/info").catch(() => void 0),
      settle("Supervisor /network/info", sv.get("/network/info"))
    ]);
    let updateEntities = [];
    let integrations = [];
    let homeAssistant = core ? mapHomeAssistantInfo({ core }) : null;
    const ha = await settle("Home Assistant WebSocket", deps.haConnect());
    if (ha) {
      try {
        const call = (msg) => ha.call(msg);
        const [states, registry, entries, manifests, config, areas] = await Promise.all([
          settle("get_states", call({ type: "get_states" })),
          settle(
            "entity_registry",
            call({ type: "config/entity_registry/list" })
          ),
          settle("config_entries", call({ type: "config_entries/get" })),
          settle("manifest/list", call({ type: "manifest/list" })),
          settle("get_config", call({ type: "get_config" })),
          settle("area_registry", call({ type: "config/area_registry/list" }))
        ]);
        const notifications = await settle(
          "persistent_notification",
          call({ type: "persistent_notification/get" })
        );
        const repairs = await settle("repairs", loadRepairs(call, config?.language || "de"));
        if (states) updateEntities = mapUpdateEntities(states, registry ?? []);
        if (entries) integrations = mapIntegrations(entries, manifests ?? []);
        homeAssistant = mapHomeAssistantInfo({
          core,
          config,
          states,
          areas,
          repairs,
          notifications: notifications ? mapNotifications(notifications) : []
        });
      } finally {
        ha.close();
      }
    }
    const [mem, load, uptime, temperatureC, cpu] = await Promise.all([
      deps.host.meminfo(),
      deps.host.loadavg(),
      deps.host.uptime(),
      deps.host.temperature(),
      cpuPercent()
    ]);
    const resources = {
      cpuPercent: cpu,
      load1: load?.[0] ?? null,
      load5: load?.[1] ?? null,
      load15: load?.[2] ?? null,
      memoryTotalBytes: mem?.totalBytes ?? null,
      memoryUsedBytes: mem?.usedBytes ?? null,
      diskTotalBytes: gbToBytes(hostInfo?.disk_total),
      diskUsedBytes: gbToBytes(hostInfo?.disk_used),
      temperatureC,
      uptimeSeconds: uptime
    };
    return {
      agentVersion: deps.agentVersion,
      collectedAt: now().toISOString(),
      system: {
        hostname: clip(hostInfo?.hostname ?? info?.hostname),
        board: clip(os?.board, 100),
        arch: clip(info?.arch, 50),
        operatingSystem: clip(hostInfo?.operating_system),
        kernel: clip(hostInfo?.kernel, 100),
        timezone: clip(info?.timezone, 100)
      },
      networkInterfaces: mapNetworkInterfaces(network),
      resources,
      components: [
        ...mapHomeAssistant({ core, os, supervisor }),
        ...mapAddons(addons?.addons ?? [], self?.slug ?? null),
        ...updateEntities
      ],
      integrations,
      homeAssistant,
      collectErrors: errors.slice(0, 50).map((e) => e.slice(0, 500))
    };
  };
}

// src/config.ts
import { readFile as readFile2 } from "node:fs/promises";
var AGENT_VERSION = "0.7.0";
var blankToUndefined = (v) => typeof v === "string" && v.trim() === "" ? void 0 : v;
var optionsSchema = external_exports.object({
  api_url: external_exports.string().url("api_url muss eine URL sein, z. B. https://api.edge.secudomo.de"),
  /** Installationscode aus Edge (einmalig); danach meldet sich der Agent mit seinem Schlüssel. */
  install_code: external_exports.preprocess(blankToUndefined, external_exports.string().trim().optional())
});
async function loadAgentConfig(env = process.env, optionsPath = "/data/options.json") {
  const fromFile = await readFile2(optionsPath, "utf8").then((t) => JSON.parse(t)).catch(() => ({}));
  const parsed = optionsSchema.safeParse({
    api_url: env.EDGE_API_URL ?? fromFile.api_url,
    install_code: env.EDGE_INSTALL_CODE ?? fromFile.install_code
  });
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Add-on-Konfiguration unvollst\xE4ndig: ${issues}`);
  }
  const supervisorToken = env.SUPERVISOR_TOKEN ?? "";
  if (!supervisorToken) {
    throw new Error("SUPERVISOR_TOKEN fehlt: Der Agent muss als Home-Assistant-Add-on laufen.");
  }
  const supervisorUrl = env.SUPERVISOR_URL ?? "http://supervisor";
  return {
    apiUrl: parsed.data.api_url,
    installCode: parsed.data.install_code ?? null,
    dataDir: env.EDGE_DATA_DIR ?? "/data",
    backupDir: env.EDGE_BACKUP_DIR ?? "/backup",
    supervisorUrl,
    supervisorToken,
    haWebsocketUrl: `${supervisorUrl.replace(/^http/, "ws")}/core/websocket`
  };
}

// src/execute.ts
async function executeUpdate(cmd, deps) {
  const { key, kind } = cmd.target;
  const sv = deps.supervisor;
  switch (kind) {
    case "core":
      await sv.post("/core/update", { backup: cmd.options.backup });
      return;
    case "os":
      await sv.post("/os/update", {});
      return;
    case "supervisor":
      await sv.post("/supervisor/update", {});
      return;
    case "addon":
    case "agent": {
      const slug = key.replace(/^addon:/, "");
      if (!slug || slug === key) throw new Error(`Ung\xFCltiger Add-on-Schl\xFCssel ${key}`);
      await sv.post(`/store/addons/${encodeURIComponent(slug)}/update`, {
        backup: cmd.options.backup
      });
      return;
    }
    case "integration":
    case "device": {
      const entityId = key.replace(/^entity:/, "");
      if (!entityId.startsWith("update.")) throw new Error(`Ung\xFCltige Update-Entit\xE4t ${key}`);
      const ha = await deps.haConnect();
      try {
        await ha.call(
          {
            type: "call_service",
            domain: "update",
            service: "install",
            target: { entity_id: entityId }
          },
          60 * 6e4
        );
      } finally {
        ha.close();
      }
      return;
    }
  }
}

// src/ha-websocket.ts
function createHaConnector(url, token) {
  return () => new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    let nextId = 1;
    const pending = /* @__PURE__ */ new Map();
    const fail = (err) => {
      for (const p of pending.values()) p.reject(err);
      pending.clear();
    };
    const authTimer = setTimeout(() => {
      ws.close();
      reject(new Error("Home Assistant: keine Antwort auf die Anmeldung"));
    }, 15e3);
    const session = {
      call(message4, timeoutMs = 3e4) {
        const id = nextId++;
        return new Promise((res, rej) => {
          const timer = setTimeout(() => {
            pending.delete(id);
            rej(new Error(`Home Assistant: Zeit\xFCberschreitung bei ${String(message4.type)}`));
          }, timeoutMs);
          pending.set(id, {
            resolve: (v) => {
              clearTimeout(timer);
              res(v);
            },
            reject: (e) => {
              clearTimeout(timer);
              rej(e);
            }
          });
          ws.send(JSON.stringify({ ...message4, id }));
        });
      },
      close: () => ws.close()
    };
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      switch (msg.type) {
        case "auth_required":
          ws.send(JSON.stringify({ type: "auth", access_token: token }));
          return;
        case "auth_ok":
          clearTimeout(authTimer);
          resolve(session);
          return;
        case "auth_invalid":
          clearTimeout(authTimer);
          ws.close();
          reject(new Error(`Home Assistant: Anmeldung abgelehnt (${msg.message ?? ""})`));
          return;
        case "result": {
          const p = msg.id != null ? pending.get(msg.id) : void 0;
          if (!p) return;
          pending.delete(msg.id);
          if (msg.success) p.resolve(msg.result);
          else p.reject(new Error(msg.error?.message ?? "Home Assistant: Befehl fehlgeschlagen"));
        }
      }
    });
    ws.addEventListener("error", () => {
      clearTimeout(authTimer);
      const err = new Error(`Home Assistant: WebSocket ${url} nicht erreichbar`);
      fail(err);
      reject(err);
    });
    ws.addEventListener("close", () => fail(new Error("Home Assistant: Verbindung geschlossen")));
  });
}

// src/identity.ts
import {
  createHash,
  createPrivateKey,
  generateKeyPairSync,
  randomUUID,
  sign
} from "node:crypto";
import { mkdir, readFile as readFile3, rename, writeFile } from "node:fs/promises";
import path from "node:path";
var IDENTITY_FILE = "device-key.json";
var DEVICE_TOKEN_AUDIENCE = "secudomo-edge-agent";
var codeHash = (code) => createHash("sha256").update(code.toUpperCase().replace(/[\s-]/g, "")).digest("hex");
async function loadIdentity(dataDir) {
  try {
    const raw = JSON.parse(await readFile3(path.join(dataDir, IDENTITY_FILE), "utf8"));
    if (typeof raw?.gatewayId === "string" && typeof raw?.privateKeyPem === "string") {
      return raw;
    }
  } catch {
  }
  return null;
}
async function saveIdentity(dataDir, id) {
  await mkdir(dataDir, { recursive: true });
  const file = path.join(dataDir, IDENTITY_FILE);
  await writeFile(`${file}.tmp`, JSON.stringify(id, null, 2), { mode: 384 });
  await rename(`${file}.tmp`, file);
}
async function ensureIdentity(opts) {
  const current = await loadIdentity(opts.dataDir);
  const newCode = opts.installCode && (!current || current.installCodeHash !== codeHash(opts.installCode));
  if (current && !newCode) return current;
  if (!newCode) {
    throw new Error(
      "Nicht angemeldet: Installationscode aus SecuDomo Edge in der Add-on-Konfiguration eintragen."
    );
  }
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  const x = publicKey.export({ format: "jwk" }).x;
  const res = await opts.api.enroll({ publicKey: x, installCode: opts.installCode });
  const identity = {
    gatewayId: res.gatewayId,
    gatewayName: res.gatewayName,
    privateKeyPem: privateKey.export({ format: "pem", type: "pkcs8" }).toString(),
    publicKey: x,
    installCodeHash: codeHash(opts.installCode),
    enrolledAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  await saveIdentity(opts.dataDir, identity);
  opts.log.info(`Bei Edge angemeldet als \u201E${res.gatewayName}\u201C (Installationscode)`);
  return identity;
}
var b64url = (v) => Buffer.from(v).toString("base64url");
function deviceTokenSigner(identity, now = Date.now) {
  const key = createPrivateKey(identity.privateKeyPem);
  return () => {
    const iat = Math.floor(now() / 1e3);
    const header = b64url(JSON.stringify({ alg: "EdDSA", typ: "JWT" }));
    const payload = b64url(
      JSON.stringify({
        iss: identity.gatewayId,
        aud: DEVICE_TOKEN_AUDIENCE,
        iat,
        exp: iat + 60,
        jti: randomUUID()
      })
    );
    const signature = sign(null, Buffer.from(`${header}.${payload}`), key);
    return `${header}.${payload}.${b64url(signature)}`;
  };
}

// src/restore.ts
import { createWriteStream } from "node:fs";
import { rename as rename2, rm } from "node:fs/promises";
import path2 from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

// src/supervisor.ts
import http from "node:http";
var SupervisorError = class extends Error {
  constructor(status, message4) {
    super(message4);
    this.status = status;
    this.name = "SupervisorError";
  }
};
function createSupervisorClient(baseUrl, token) {
  function request(method, path4, body, timeoutMs) {
    const url = new URL(path4, baseUrl);
    const payload = body === void 0 ? void 0 : JSON.stringify(body);
    return new Promise((resolve, reject) => {
      const req = http.request(
        url,
        {
          method,
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            ...payload ? { "Content-Type": "application/json" } : {}
          },
          timeout: timeoutMs
        },
        (res) => {
          const chunks = [];
          res.on("data", (c) => chunks.push(c));
          res.on("end", () => {
            const text2 = Buffer.concat(chunks).toString("utf8");
            let parsed = null;
            try {
              parsed = text2 ? JSON.parse(text2) : null;
            } catch {
            }
            const status = res.statusCode ?? 0;
            if (status >= 400 || parsed?.result === "error") {
              reject(
                new SupervisorError(
                  status,
                  parsed?.message || `Supervisor ${method} ${path4} fehlgeschlagen (${status})`
                )
              );
              return;
            }
            resolve(parsed?.data ?? {});
          });
        }
      );
      req.on(
        "timeout",
        () => req.destroy(new Error(`Supervisor ${method} ${path4}: Zeit\xFCberschreitung`))
      );
      req.on("error", reject);
      if (payload) req.write(payload);
      req.end();
    });
  }
  return {
    get: (path4) => request("GET", path4, void 0, 3e4),
    // Updates: bis zu einer Stunde warten (OS-Downloads auf langsamen Leitungen).
    post: (path4, body, timeoutMs = 60 * 6e4) => request("POST", path4, body ?? {}, timeoutMs),
    download: (path4) => new Promise((resolve, reject) => {
      const req = http.get(
        new URL(path4, baseUrl),
        { headers: { Authorization: `Bearer ${token}` }, timeout: 6e4 },
        (res) => {
          if ((res.statusCode ?? 0) >= 400) {
            res.resume();
            reject(
              new SupervisorError(
                res.statusCode ?? 0,
                `Supervisor GET ${path4}: ${res.statusCode}`
              )
            );
            return;
          }
          const len = Number(res.headers["content-length"]);
          resolve({ stream: res, length: Number.isFinite(len) && len > 0 ? len : null });
        }
      );
      req.on(
        "timeout",
        () => req.destroy(new Error(`Supervisor GET ${path4}: Zeit\xFCberschreitung`))
      );
      req.on("error", reject);
    })
  };
}

// src/restore.ts
function isProtectedAddon(slug, selfSlug) {
  return slug === selfSlug || /netbird/i.test(slug);
}
async function localInfo(sv, slug) {
  try {
    return await sv.get(`/backups/${encodeURIComponent(slug)}/info`);
  } catch (err) {
    if (err instanceof SupervisorError && (err.status === 404 || err.status === 400)) return null;
    throw err;
  }
}
async function downloadToBackupDir(deps, backupId, slug) {
  const dl = await deps.api.backupDownload(backupId);
  const doFetch = deps.fetch ?? fetch;
  const res = await doFetch(dl.downloadUrl, { signal: AbortSignal.timeout(2 * 36e5) });
  if (!res.ok || !res.body) throw new Error(`Download aus SharePoint: HTTP ${res.status}`);
  const target = path2.join(deps.backupDir, `edge-restore-${slug}.tar`);
  const partial = `${target}.partial`;
  try {
    await pipeline(Readable.fromWeb(res.body), createWriteStream(partial));
    await rename2(partial, target);
  } catch (err) {
    await rm(partial, { force: true });
    throw err;
  }
  deps.log.info(`Backup ${slug} heruntergeladen (${dl.sizeBytes} Byte)`);
  await deps.supervisor.post("/backups/reload", {}, 5 * 6e4);
  return dl.password;
}
async function executeRestore(cmd, deps) {
  const sv = deps.supervisor;
  const { id: backupId, slug } = cmd.backup;
  let info = await localInfo(sv, slug);
  let password = null;
  if (!info) {
    password = await downloadToBackupDir(deps, backupId, slug);
    info = await localInfo(sv, slug);
    if (!info) throw new Error(`Supervisor kennt das Backup ${slug} nach dem Download nicht`);
  } else if (info.protected) {
    password = (await deps.api.backupDownload(backupId)).password;
  }
  if (info.protected && !password) {
    throw new Error("Backup ist verschl\xFCsselt, Edge hat keinen Schl\xFCssel daf\xFCr");
  }
  const self = await sv.get("/addons/self/info").catch(() => ({}));
  const selfSlug = self.slug ?? null;
  const addons = (info.addons ?? []).map((a) => a.slug).filter((s) => !isProtectedAddon(s, selfSlug));
  const skipped = (info.addons ?? []).map((a) => a.slug).filter((s) => isProtectedAddon(s, selfSlug));
  deps.log.info(
    `Stelle ${slug} wieder her: Home Assistant, ${addons.length} Add-ons, Ordner ${(info.folders ?? []).join(", ") || "\u2013"}` + (skipped.length ? `; ausgelassen: ${skipped.join(", ")}` : "")
  );
  await sv.post(
    `/backups/${encodeURIComponent(slug)}/restore/partial`,
    {
      homeassistant: Boolean(info.homeassistant),
      addons,
      folders: info.folders ?? [],
      ...password ? { password } : {}
    },
    2 * 36e5
  );
  return `Wiederhergestellt: Home Assistant, ${addons.length} Add-ons` + (skipped.length ? ` (nicht angefasst: ${skipped.join(", ")})` : "");
}

// src/setup.ts
import { randomInt } from "node:crypto";
import { mkdir as mkdir2, readFile as readFile4, rename as rename3, writeFile as writeFile2 } from "node:fs/promises";
import path3 from "node:path";
var TERMINAL_ADDON = "core_ssh";
var FILE_EDITOR_ADDON = "core_configurator";
var BROWSER_TOOLS = [
  { slug: TERMINAL_ADDON, name: "Terminal & SSH" },
  { slug: FILE_EDITOR_ADDON, name: "File editor" }
];
var NETBIRD_REPOSITORY = "https://github.com/netbirdio/addon-netbird";
var NETBIRD_ADDON = "netbird";
var SETUP_STATE_FILE = "setup-state.json";
var LOCAL_BACKUP_AGENT = "hassio.local";
var LOCAL_BACKUP_COPIES = 3;
var SETUP_RECHECK_MS = 15 * 6e4;
var message3 = (err) => err instanceof Error ? err.message : String(err);
var normalizeUrl = (u) => (u ?? "").trim().toLowerCase().replace(/\.git$/, "").replace(/\/+$/, "");
async function loadSetupState(dataDir) {
  try {
    const raw = JSON.parse(await readFile4(path3.join(dataDir, SETUP_STATE_FILE), "utf8"));
    return raw && typeof raw === "object" ? raw : {};
  } catch {
    return {};
  }
}
async function saveSetupState(dataDir, state) {
  await mkdir2(dataDir, { recursive: true });
  const file = path3.join(dataDir, SETUP_STATE_FILE);
  await writeFile2(`${file}.tmp`, JSON.stringify(state, null, 2), { mode: 384 });
  await rename3(`${file}.tmp`, file);
}
function generateBackupPassword() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const blocks = Array.from(
    { length: 7 },
    () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join("")
  );
  return blocks.join("-");
}
async function ensureInstalled(sv, slug, log2) {
  const { addons } = await sv.get("/store/addons");
  const entry = (addons ?? []).find((a) => a.slug === slug);
  if (!entry) throw new Error(`Add-on ${slug} ist im Add-on-Store nicht zu finden`);
  if (entry.installed) return false;
  log2.info(`Add-on ${slug} wird installiert`);
  await sv.post(`/store/addons/${slug}/install`, {}, 30 * 6e4);
  log2.info(`Add-on ${slug} installiert`);
  return true;
}
async function ensureRunning(sv, slug, log2, change = {}, opts = {}) {
  const restartOnChange = opts.restartOnChange ?? true;
  const info = await sv.get(`/addons/${slug}/info`);
  const current = info.options ?? {};
  const options = change.options ? { ...current, ...change.options } : void 0;
  const changed = options !== void 0 && JSON.stringify(options) !== JSON.stringify(current);
  const body = {};
  if (info.boot !== "auto") body.boot = "auto";
  if (info.watchdog !== true) body.watchdog = true;
  if (opts.ingressPanel && info.ingress_panel !== true) body.ingress_panel = true;
  if (changed) body.options = options;
  if (Object.keys(body).length > 0) {
    await sv.post(`/addons/${slug}/options`, body, 6e4);
  }
  if (info.state !== "started") {
    log2.info(`Add-on ${slug} wird gestartet`);
    await sv.post(`/addons/${slug}/start`, {}, 5 * 6e4);
  } else if (changed && restartOnChange) {
    log2.info(`Add-on ${slug} wird mit neuer Konfiguration neu gestartet`);
    await sv.post(`/addons/${slug}/restart`, {}, 5 * 6e4);
  }
  return { info, changed };
}
async function ensureSelfWatchdog(sv) {
  const self = await sv.get("/addons/self/info");
  if (self.watchdog !== true) await sv.post("/addons/self/options", { watchdog: true }, 6e4);
}
async function ensureBrowserTool(deps, slug) {
  await ensureInstalled(deps.supervisor, slug, deps.log);
  await ensureRunning(deps.supervisor, slug, deps.log, {}, { ingressPanel: true });
}
async function netbirdSlug(sv, log2) {
  const find = async () => {
    const repos = await sv.get(
      "/store/repositories"
    );
    const list = Array.isArray(repos) ? repos : repos.repositories ?? [];
    return list.find((r) => normalizeUrl(r.source ?? r.url) === normalizeUrl(NETBIRD_REPOSITORY));
  };
  let repo = await find();
  if (!repo) {
    log2.info("NetBird-Repository wird dem Add-on-Store hinzugef\xFCgt");
    await sv.post("/store/repositories", { repository: NETBIRD_REPOSITORY }, 5 * 6e4);
    repo = await find();
    if (!repo) throw new Error("NetBird-Repository nach dem Hinzuf\xFCgen nicht im Store");
  }
  return `${repo.slug}_${NETBIRD_ADDON}`;
}
async function ensureNetbird(deps, setup) {
  const sv = deps.supervisor;
  const now = deps.now?.() ?? /* @__PURE__ */ new Date();
  const slug = await netbirdSlug(sv, deps.log);
  await ensureInstalled(sv, slug, deps.log);
  const state = await loadSetupState(deps.dataDir);
  const keyValid = state.netbirdKeyExpiresAt !== void 0 && (state.netbirdKeyExpiresAt === null || Date.parse(state.netbirdKeyExpiresAt) > now.getTime());
  if (!setup.netbirdJoined && !keyValid) {
    let key;
    try {
      key = await deps.api.netbirdSetupKey();
    } catch (err) {
      if (err instanceof EdgeApiError && err.status === 409) {
        deps.log.info(`NetBird: ${err.message}`);
        await ensureRunning(sv, slug, deps.log);
        return;
      }
      throw err;
    }
    const info = await sv.get(`/addons/${slug}/info`);
    const hostname = typeof info.options?.hostname === "string" ? info.options.hostname : "";
    await ensureRunning(sv, slug, deps.log, {
      options: {
        management_url: key.managementUrl,
        setup_key: key.setupKey,
        // Name nur beim ersten Mal: ein neuer Name erzeugt in NetBird ein neues Gerät.
        hostname: hostname || key.hostname
      }
    });
    await saveSetupState(deps.dataDir, {
      ...state,
      netbirdKeyExpiresAt: key.expiresAt,
      netbirdConfiguredAt: now.toISOString()
    });
    deps.log.info(`NetBird mit Setup-Key von Edge eingerichtet (${key.managementUrl})`);
    return;
  }
  await ensureRunning(
    sv,
    slug,
    deps.log,
    setup.netbirdJoined ? { options: { setup_key: "" } } : {},
    { restartOnChange: false }
  );
}
async function ensureHaBackups(deps) {
  if (!deps.haConnect) return;
  const state = await loadSetupState(deps.dataDir);
  if (state.haBackupsConfiguredAt) return;
  const session = await deps.haConnect();
  try {
    const info = await session.call({ type: "backup/config/info" });
    const config = info?.config ?? {};
    const alreadySet = config.automatic_backups_configured === true || (config.schedule?.recurrence ?? "never") !== "never";
    if (!alreadySet) {
      const password = config.create_backup?.password || (deps.newBackupPassword ?? generateBackupPassword)();
      await session.call({
        type: "backup/config/update",
        create_backup: {
          agent_ids: [LOCAL_BACKUP_AGENT],
          include_all_addons: true,
          include_database: true,
          include_folders: ["share", "ssl", "media", "addons/local"],
          password
        },
        retention: { copies: LOCAL_BACKUP_COPIES, days: null },
        schedule: { recurrence: "daily", time: null, days: [] },
        automatic_backups_configured: true
      });
      deps.log.info(
        "Automatische Backups in Home Assistant eingeschaltet (t\xE4glich, verschl\xFCsselt)"
      );
    } else {
      deps.log.info("Automatische Backups sind in Home Assistant schon eingerichtet");
    }
  } finally {
    session.close();
  }
  await saveSetupState(deps.dataDir, {
    ...await loadSetupState(deps.dataDir),
    haBackupsConfiguredAt: (deps.now?.() ?? /* @__PURE__ */ new Date()).toISOString()
  });
}
async function reconcileSetup(deps, setup) {
  const failed = [];
  const step = async (name, fn) => {
    try {
      await fn();
    } catch (err) {
      failed.push(name);
      deps.log.warn(`Einrichtung \u201E${name}\u201C fehlgeschlagen: ${message3(err)}`);
    }
  };
  await step("Watchdog des Agenten", () => ensureSelfWatchdog(deps.supervisor));
  if (setup.remoteAccess) {
    await step("NetBird", () => ensureNetbird(deps, setup));
  }
  for (const tool of BROWSER_TOOLS) {
    await step(tool.name, () => ensureBrowserTool(deps, tool.slug));
  }
  if (setup.backupEnabled) await step("Backups in Home Assistant", () => ensureHaBackups(deps));
  return failed;
}
function createSetupRunner(deps) {
  let running = null;
  let lastKey = null;
  let lastRun = 0;
  const now = () => (deps.now?.() ?? /* @__PURE__ */ new Date()).getTime();
  return {
    trigger(setup) {
      if (running) return null;
      const key = JSON.stringify(setup);
      if (key === lastKey && now() - lastRun < SETUP_RECHECK_MS) return null;
      lastKey = key;
      lastRun = now();
      running = reconcileSetup(deps, setup).finally(() => {
        running = null;
      });
      return running;
    },
    idle: () => running ?? Promise.resolve([])
  };
}

// src/main.ts
var log = {
  info: (m) => console.log(`[INFO] ${m}`),
  warn: (m) => console.warn(`[WARN] ${m}`),
  error: (m) => console.error(`[ERROR] ${m}`)
};
var BACKUP_SYNC_MS = 60 * 6e4;
var FIRST_BACKUP_SYNC_MS = 2 * 6e4;
async function main() {
  const config = await loadAgentConfig();
  const supervisor = createSupervisorClient(config.supervisorUrl, config.supervisorToken);
  const haConnect = createHaConnector(config.haWebsocketUrl, config.supervisorToken);
  log.info(`SecuDomo-Agent ${AGENT_VERSION} startet, Edge-API: ${config.apiUrl}`);
  const identity = await ensureIdentity({
    dataDir: config.dataDir,
    installCode: config.installCode,
    api: createEdgeApi(config.apiUrl, null),
    log
  });
  const api = createEdgeApi(config.apiUrl, deviceTokenSigner(identity));
  log.info(`Angemeldet als \u201E${identity.gatewayName}\u201C (${identity.gatewayId})`);
  let backupEnabled = true;
  const setupRunner = createSetupRunner({
    supervisor,
    api,
    haConnect,
    dataDir: config.dataDir,
    log
  });
  const agent = createAgent({
    collect: createCollector({
      supervisor,
      haConnect,
      host: createHostReader(),
      agentVersion: AGENT_VERSION
    }),
    api,
    execute: async (cmd) => {
      if (cmd.type === "restore") {
        return executeRestore(cmd, { supervisor, api, backupDir: config.backupDir, log });
      }
      if (cmd.type === "backup") {
        const done = await createManualBackup({ supervisor, haConnect, log });
        void backupTick();
        return done;
      }
      return executeUpdate(cmd, { supervisor, haConnect });
    },
    log,
    onSetup: (setup) => {
      if (setup.backupEnabled !== backupEnabled) {
        log.info(`Backups nach Edge ${setup.backupEnabled ? "ein" : "aus"}geschaltet`);
      }
      backupEnabled = setup.backupEnabled;
      setupRunner.trigger(setup);
    }
  });
  const stop = new AbortController();
  for (const signal of ["SIGTERM", "SIGINT"]) {
    process.on(signal, () => {
      log.info(`${signal} empfangen, beende nach dem laufenden Schritt`);
      stop.abort();
    });
  }
  let backupRunning = false;
  let backupAgain = false;
  const backupTick = async () => {
    if (stop.signal.aborted || !backupEnabled) return;
    if (backupRunning) {
      backupAgain = true;
      return;
    }
    backupRunning = true;
    try {
      await syncBackupPassword({ supervisor, api, haConnect, log }).catch((err) => {
        if (!(err instanceof EdgeApiError && err.status === 409)) {
          log.warn(`Backup-Schl\xFCssel nicht \xFCbertragen: ${err.message}`);
        }
      });
      const r = await syncBackups({ supervisor, api, log });
      if (r.uploaded || r.failed) {
        log.info(`Backup-Abgleich: ${r.uploaded} hochgeladen, ${r.failed} fehlgeschlagen`);
      }
    } catch (err) {
      if (err instanceof EdgeApiError && err.status === 409) {
        log.info(`Backups nach Edge aus: ${err.message}`);
      } else {
        log.warn(`Backup-Abgleich fehlgeschlagen: ${err.message}`);
      }
    } finally {
      backupRunning = false;
    }
    if (backupAgain) {
      backupAgain = false;
      await backupTick();
    }
  };
  const first = setTimeout(() => void backupTick(), FIRST_BACKUP_SYNC_MS);
  const timer = setInterval(() => void backupTick(), BACKUP_SYNC_MS);
  stop.signal.addEventListener("abort", () => {
    clearTimeout(first);
    clearInterval(timer);
  });
  await agent.run(stop.signal);
}
main().catch((err) => {
  log.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
