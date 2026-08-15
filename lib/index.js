import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";
//#region lib/types/index.js
var __runInitializers = function(thisArg, initializers, value) {
	var useValue = arguments.length > 2;
	for (var i = 0; i < initializers.length; i++) value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
	return useValue ? value : void 0;
};
var __esDecorate = function(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
	function accept(f) {
		if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
		return f;
	}
	var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
	var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
	var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
	var _, done = false;
	for (var i = decorators.length - 1; i >= 0; i--) {
		var context = {};
		for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
		for (var p in contextIn.access) context.access[p] = contextIn.access[p];
		context.addInitializer = function(f) {
			if (done) throw new TypeError("Cannot add initializers after decoration has completed");
			extraInitializers.push(accept(f || null));
		};
		var result = (0, decorators[i])(kind === "accessor" ? {
			get: descriptor.get,
			set: descriptor.set
		} : descriptor[key], context);
		if (kind === "accessor") {
			if (result === void 0) continue;
			if (result === null || typeof result !== "object") throw new TypeError("Object expected");
			if (_ = accept(result.get)) descriptor.get = _;
			if (_ = accept(result.set)) descriptor.set = _;
			if (_ = accept(result.init)) initializers.unshift(_);
		} else if (_ = accept(result)) if (kind === "field") initializers.unshift(_);
		else descriptor[key] = _;
	}
	if (target) Object.defineProperty(target, contextIn.name, descriptor);
	done = true;
};
const DONE_NOTES = [
	"任务完成！",
	"搞定啦！",
	"圆满收工！",
	"一切顺利～",
	"完工！"
];
/** Folds the whole process's agent activity into a single pet mood. */
let PetStatusGateway = (() => {
	let _classSuper = TypertRemoteService;
	let _instanceExtraInitializers = [];
	let _status_decorators;
	return class PetStatusGateway extends _classSuper {
		static {
			const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(_classSuper[Symbol.metadata] ?? null) : void 0;
			_status_decorators = [Remote("status")];
			__esDecorate(this, null, _status_decorators, {
				kind: "method",
				name: "status",
				static: false,
				private: false,
				access: {
					has: (obj) => "status" in obj,
					get: (obj) => obj.status
				},
				metadata: _metadata
			}, null, _instanceExtraInitializers);
			if (_metadata) Object.defineProperty(this, Symbol.metadata, {
				enumerable: true,
				configurable: true,
				writable: true,
				value: _metadata
			});
		}
		agentStatus = (__runInitializers(this, _instanceExtraInitializers), "idle");
		streams = 0;
		tools = 0;
		phaseErr = false;
		doneSeq = 0;
		errSeq = 0;
		lastToolEnd = 0;
		constructor(ctx) {
			super(ctx, "petStatus");
			const on = ctx.on.bind(ctx);
			on("agent/status", (payload) => {
				const next = payload.status === "running" ? "running" : "idle";
				if (next === "idle") {
					this.streams = 0;
					this.tools = 0;
				}
				const wasBusy = this.isBusy();
				if (next === "running" && this.agentStatus !== "running") this.phaseErr = false;
				this.agentStatus = next;
				if (wasBusy && !this.isBusy()) if (this.phaseErr) this.errSeq += 1;
				else this.doneSeq += 1;
			});
			on("agent/error", () => {
				this.phaseErr = true;
			});
			on("llm/stream", (_options, next) => {
				this.streams += 1;
				const gateway = this;
				let iter;
				try {
					iter = next();
				} catch (error) {
					this.streams -= 1;
					throw error;
				}
				return (async function* wrapped() {
					try {
						for await (const chunk of iter) yield chunk;
					} finally {
						gateway.streams -= 1;
					}
				})();
			});
			on("tools/execute", async (_exec, next) => {
				this.tools += 1;
				try {
					return await next();
				} finally {
					this.tools -= 1;
					this.lastToolEnd = Date.now();
				}
			});
		}
		/** Current folded pet mood and completion counters. */
		status() {
			const toolLinger = Date.now() - this.lastToolEnd < 600;
			let mode = "idle";
			if (this.phaseErr && this.isBusy()) mode = "error";
			else if (this.streams > 0) mode = "thinking";
			else if (this.isBusy() || toolLinger) mode = "working";
			return {
				mode,
				doneSeq: this.doneSeq,
				errSeq: this.errSeq,
				doneNote: DONE_NOTES[this.doneSeq % DONE_NOTES.length] ?? "任务完成！"
			};
		}
		isBusy() {
			return this.agentStatus === "running" || this.streams > 0 || this.tools > 0;
		}
	};
})();
//#endregion
export { PetStatusGateway, PetStatusGateway as default };
