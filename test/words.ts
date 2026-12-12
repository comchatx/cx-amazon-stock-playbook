/** The words Jack signed on 2026-11-11 for the Plugins page: the card's name and line, each template's and each skill's. */
export const NAME = "Amazon Stock Playbook";
export const LINE = { en: "Shows where your Amazon stock is, and when to restock.", zh: "看清亚马逊库存都在哪，算出何时补货、补多少。" } as const;
export const SKILL_WORDS = {
  "stock-position": { zh: "查清库存在哪、处于什么状态、能卖多少。", en: "Where your stock is, its state, and what can sell now." },
  "stock-cost": { zh: "算出仓储、库龄等压库存的费用。", en: "What holding stock costs: storage, aged stock and more." },
  "stock-out": { zh: "分析断货的影响和被低估的需求。", en: "What a stock-out stops, and the demand it hides." },
  "restock": { zh: "读懂补货建议，算出发多少、何时发。", en: "Amazon's restock advice, and how much to send when." },
  "stock-inbound": { zh: "跟踪在途库存，查收货短缺和入库费用。", en: "Stock on its way: when it sells, shortfalls and fees." },
  "stuck-stock": { zh: "找出卡住的库存，以及每条出路的代价。", en: "Stuck stock, and what each way out costs." },
  "fbm-and-channels": { zh: "管理自发货数量、多渠道配送和站外库存。", en: "Your own-fulfilled quantity, MCF and stock elsewhere." },
} as const;
export const PROMPT_WORDS = {
  "stock-position": { zh: "盘点亚马逊库存：在哪、能卖多少、哪些卡住了。", en: "See where my Amazon stock is and what shoppers can buy now.", body: "See where my Amazon stock is and what shoppers can buy now.", reads: "Its reads are in the `stock-position` skill's `references/reads-and-roles.md` and `references/reports-and-ledger.md`: `getInventorySummaries`, `GET_AFN_INVENTORY_DATA`, `GET_AFN_INVENTORY_DATA_BY_COUNTRY`, `GET_FBA_MYI_UNSUPPRESSED_INVENTORY_DATA` and `GET_RESERVED_INVENTORY_DATA`." },
  "restock-plan": { zh: "看看哪些商品该补货，发多少、何时发。", en: "See which products need more stock, and how much to send and when.", body: "See which products need more stock, and how much to send and when.", reads: "Its reads are in the `restock` skill's `references/reports.md` and `references/methods.md`: `GET_FBA_INVENTORY_PLANNING_DATA` and `GET_RESTOCK_INVENTORY_RECOMMENDATIONS_REPORT`, shipped units from the planning report." },
  "stock-cost": { zh: "算出上个月在亚马逊压库存花了多少钱。", en: "Work out what holding my Amazon stock cost last month.", body: "Work out what holding my Amazon stock cost last month.", reads: "Its reads are in the `stock-cost` skill's `references/reads.md` and `references/storage.md`: `GET_FBA_STORAGE_FEE_CHARGES_DATA`, `GET_FBA_FULFILLMENT_LONGTERM_STORAGE_FEE_CHARGES_DATA`, `GET_FBA_INVENTORY_PLANNING_DATA` and the Finances API's `listTransactions`." },
  "stuck-stock": { zh: "找出滞留、冗余、超龄和不可售的库存及其出路。", en: "Find my stuck stock and what each way out costs.", body: "Find my stuck stock and what each way out costs.", reads: "Its reads are in the `stuck-stock` skill's `references/stranded.md`, `references/excess-and-aged.md` and `references/ways-out.md`: `GET_STRANDED_INVENTORY_UI_DATA`, `GET_FBA_INVENTORY_PLANNING_DATA`, `GET_FBA_RECOMMENDED_REMOVAL_DATA` and `GET_FBA_FULFILLMENT_REMOVAL_ORDER_DETAIL_DATA`." },
  "stockout-review": { zh: "复盘最近的断货：断了多久、为什么断。", en: "Look back at my recent stock-outs and what they likely cost.", body: "Look back at my recent stock-outs and what they likely cost.", reads: "Its reads are in the `stock-out` skill's `references/data.md`: `GET_LEDGER_SUMMARY_VIEW_DATA`, `GET_RESTOCK_INVENTORY_RECOMMENDATIONS_REPORT` and `getInventorySummaries`." },
} as const;
/** The signed Overview, each README whole. */
export const OVERVIEW = {
  "README.md": "cx reads your stock in Amazon's warehouses: where each product is, what shoppers can buy now, what it costs to hold, what is stuck and when to restock. It cannot read AWD, and changes nothing at Amazon unless you ask.\n\nSome things you can ask:\n\n- Which products will run out before the stock on its way is received?\n- Why did my storage charge go up last month?\n- How many units of last week's delivery were received short?\n\n## What it uses\n\n- **Your Amazon seller account:** cx reads your inventory, reports and shipments there.\n",
  "README.zh-CN.md": "cx 读取你放在亚马逊仓库里的库存：每个商品在哪、买家现在能买多少、压着要花多少钱、哪些卡住了，以及什么时候该补货、补多少。AWD 里的库存读不到。除非你开口，cx 不会在亚马逊做任何改动。\n\n你可以这样问：\n\n- 哪些商品撑不到在途的货入仓就会断货？\n- 上个月的仓储费为什么涨了？\n- 上周送到的那批货少收了多少件？\n\n## 用到的数据\n\n- **你的亚马逊卖家账户**：cx 在这里读取库存、报告和货件。\n",
} as const;
