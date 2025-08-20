const taskService = require('./services/task.service');

const findAll = async (req, res) => {
    try {
        const { limit, offset } = req.query;

        limit = Number(limit);
        offset = Number(offset);

        if (!limit || !offset) {
            limit = 10;
            offset = 0;
        };

        const tasks = await taskService.findAllService(limit, offset);
        const total = await taskService.countTasks();
        const currentUrl = req.baseUrl;

        const next = offset + limit;
        const nextUrl = next < total ? `${currentUrl}?limit=${limit}&offset=${next}` : null;

        const previous = offset - limit < 0 ? null : offset - limit;
        const previousUrl = previous ? `${currentUrl}?limit=${limit}&offset=${previous}` : null;

        if (tasks.length === 0) {
            return res.status(400).send({ message: 'Nenhuma task encontrada' });
        };

        res.send({
            nextUrl,
            previousUrl,
            limit,
            offset,
            total,

            results: tasks.map((tasks.Item) => {
                const user = tasksItem.user || {};

                return {
                    id: tasksItem._id,
                    title: tasksItem.title,
                    text: tasksItem.text
                }
            });
        });

    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};