// all maths is done in paisa (whole numbers) so shares always add up exactly

export const toPaisa = (n) => Math.round(Number(n) * 100)

// 100 split 3 ways -> 33.34, 33.33, 33.33 (the spare paisa go to the first people)
export const splitEqually = (totalPaisa, ids) => {
    const base = Math.floor(totalPaisa / ids.length)
    let extra = totalPaisa - base * ids.length
    return ids.map((id) => ({ id, share: base + (extra-- > 0 ? 1 : 0) }))
}

export const calculate = (members, expenses) => {
    const paid = {}
    const net = {} // positive = is owed money, negative = owes money
    members.forEach((m) => { paid[m._id] = 0; net[m._id] = 0 })

    expenses.forEach((e) => {
        const total = toPaisa(e.amount)
        paid[e.paidBy] = (paid[e.paidBy] || 0) + total
        net[e.paidBy] = (net[e.paidBy] || 0) + total
        splitEqually(total, e.splitAmong.map(String)).forEach((s) => {
            net[s.id] = (net[s.id] || 0) - s.share
        })
    })

    const balances = members.map((m) => ({
        id: m._id,
        name: m.name,
        paid: paid[m._id] / 100,
        net: net[m._id] / 100,
    }))

    // settle up: the biggest debtor pays the biggest creditor, repeat. gives few payments
    const debtors = []
    const creditors = []
    members.forEach((m) => {
        if (net[m._id] < 0) debtors.push({ m, amt: -net[m._id] })
        if (net[m._id] > 0) creditors.push({ m, amt: net[m._id] })
    })
    debtors.sort((a, b) => b.amt - a.amt)
    creditors.sort((a, b) => b.amt - a.amt)

    const transfers = []
    let i = 0
    let j = 0
    while (i < debtors.length && j < creditors.length) {
        const pay = Math.min(debtors[i].amt, creditors[j].amt)
        transfers.push({ from: debtors[i].m.name, to: creditors[j].m.name, amount: pay / 100 })
        debtors[i].amt -= pay
        creditors[j].amt -= pay
        if (debtors[i].amt === 0) i++
        if (creditors[j].amt === 0) j++
    }

    return { balances, transfers }
}
